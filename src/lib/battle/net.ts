"use client";

// Connects players' browsers straight to each other with PeerJS (WebRTC).
// The host's browser runs the game; PeerJS's free public server is only used
// to introduce browsers to each other by room code. No accounts or database.
//
// Later, with Supabase, only this file needs to change: the game rules in
// game.ts stay the same.

import type { DataConnection, Peer as PeerType, PeerError } from "peerjs";
import type { Response } from "@/lib/grade";
import {
  HOST_ID,
  HostGame,
  PROTOCOL,
  makeCode,
  type ClientMsg,
  type HostMsg,
  type RoomState,
} from "./game";

const PREFIX = "studyhub-arena-v1-";
const CONNECT_TIMEOUT_MS = 15000;

export interface Handlers {
  onState: (s: RoomState) => void;
  /** The room is gone for this player (host left, rejected, connection lost). */
  onEnd: (reason: string) => void;
}

export interface Session {
  code: string;
  /** This player's id in RoomState.players. */
  me: string;
  /** Only on the host's own computer. */
  host: HostGame | null;
  answer: (index: number, response: Response | null, ms: number) => void;
  close: () => void;
}

async function loadPeer() {
  return (await import("peerjs")).Peer;
}

function friendly(e: unknown, code?: string): Error {
  const type = (e as PeerError<string>)?.type;
  switch (type) {
    case "peer-unavailable":
      return new Error(
        `No room has the code ${code}. Check the code, or ask the host to make a new room.`,
      );
    case "network":
    case "server-error":
    case "socket-error":
    case "socket-closed":
      return new Error(
        "Couldn't reach the battle server. Check your internet connection and try again.",
      );
    case "browser-incompatible":
      return new Error(
        "This browser can't do live battles. Try Chrome, Edge, Firefox or Safari.",
      );
    default:
      return e instanceof Error ? e : new Error(String(e));
  }
}

function openPeer(
  Peer: Awaited<ReturnType<typeof loadPeer>>,
  id?: string,
): Promise<PeerType> {
  return new Promise((resolve, reject) => {
    const peer = id ? new Peer(id, { debug: 0 }) : new Peer({ debug: 0 });
    const t = setTimeout(() => {
      peer.destroy();
      reject(friendly({ type: "network" }));
    }, CONNECT_TIMEOUT_MS);
    peer.once("open", () => {
      clearTimeout(t);
      resolve(peer);
    });
    peer.once("error", (e) => {
      clearTimeout(t);
      peer.destroy();
      reject(e);
    });
  });
}

/** Makes a new room on this computer. This player is the host. */
export async function createRoom(name: string, h: Handlers): Promise<Session> {
  const Peer = await loadPeer();
  let peer: PeerType | null = null;
  let code = "";
  for (let tries = 0; !peer; tries++) {
    code = makeCode();
    try {
      peer = await openPeer(Peer, PREFIX + code);
    } catch (e) {
      // Code already used by another room: pick another one.
      if ((e as PeerError<string>)?.type !== "unavailable-id" || tries > 4)
        throw friendly(e);
    }
  }
  const p = peer;
  const conns = new Map<string, DataConnection>();
  let closed = false;

  const game = new HostGame(code, name, (state) => {
    h.onState(state);
    const msg: HostMsg = { t: "state", state };
    for (const c of conns.values()) if (c.open) c.send(msg);
  });

  p.on("connection", (conn) => {
    const drop = () => {
      if (conns.get(conn.peer) !== conn) return;
      conns.delete(conn.peer);
      game.leave(conn.peer);
    };
    conn.on("data", (raw) => {
      const msg = raw as ClientMsg;
      if (msg?.t === "hello") {
        conns.set(conn.peer, conn);
        const reason = game.join(conn.peer, msg.name, msg.v);
        if (reason) {
          conns.delete(conn.peer);
          conn.send({ t: "reject", reason } satisfies HostMsg);
          setTimeout(() => conn.close(), 1000);
        }
      } else if (msg?.t === "answer" && conns.has(conn.peer)) {
        game.handle(conn.peer, msg);
      }
    });
    conn.on("close", drop);
    conn.on("error", drop);
  });
  // Losing the link to the matchmaking server doesn't drop players already
  // here, but new players can't join until it's back.
  p.on("disconnected", () => {
    if (!closed) setTimeout(() => !closed && p.reconnect(), 1000);
  });
  p.on("error", (e) => {
    if (e.type === "peer-unavailable") return; // a player's link went away
    if (
      ["network", "server-error", "socket-error", "socket-closed"].includes(
        e.type,
      )
    )
      return; // handled by "disconnected" above
    console.warn("Battle host error", e);
  });

  // Send the first snapshot (lobby with just the host).
  game.setSettings({});

  return {
    code,
    me: HOST_ID,
    host: game,
    answer: (index, response, ms) =>
      game.handle(HOST_ID, { t: "answer", index, response, ms }),
    close: () => {
      closed = true;
      game.dispose();
      for (const c of conns.values()) c.close();
      p.destroy();
    },
  };
}

/** Joins a friend's room by its code. */
export async function joinRoom(
  rawCode: string,
  name: string,
  h: Handlers,
): Promise<Session> {
  const code = rawCode.trim().toUpperCase();
  const Peer = await loadPeer();
  const peer = await openPeer(Peer).catch((e) => {
    throw friendly(e);
  });
  let ended = false;
  const end = (reason: string) => {
    if (ended) return;
    ended = true;
    h.onEnd(reason);
    peer.destroy();
  };

  const conn = peer.connect(PREFIX + code, { reliable: true });
  await new Promise<void>((resolve, reject) => {
    const t = setTimeout(() => {
      peer.destroy();
      reject(
        new Error(
          `Couldn't connect to room ${code}. Check the code. If it's right, the host's network may be blocking direct connections.`,
        ),
      );
    }, CONNECT_TIMEOUT_MS);
    conn.once("open", () => {
      clearTimeout(t);
      resolve();
    });
    peer.once("error", (e) => {
      clearTimeout(t);
      peer.destroy();
      reject(friendly(e, code));
    });
  });

  conn.on("data", (raw) => {
    const msg = raw as HostMsg;
    if (msg?.t === "state") h.onState(msg.state);
    else if (msg?.t === "reject") end(msg.reason);
  });
  conn.on("close", () => end("The host left, so the room closed."));
  peer.on("error", (e) => {
    if (e.type === "network" || e.type === "socket-error") return;
    console.warn("Battle player error", e);
  });
  conn.send({ t: "hello", name, v: PROTOCOL } satisfies ClientMsg);

  return {
    code,
    me: peer.id,
    host: null,
    answer: (index, response, ms) => {
      if (conn.open)
        conn.send({ t: "answer", index, response, ms } satisfies ClientMsg);
    },
    close: () => {
      ended = true;
      conn.close();
      peer.destroy();
    },
  };
}
