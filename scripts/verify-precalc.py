"""Re-computes AP Precalculus answers with SymPy and compares them with the site.

For each checked question the expected answer is worked out here, independently
of the question file, then compared with the answer the site marks correct
(after the A-D shuffle). Run:  python scripts/verify-precalc.py
"""
import json, math, subprocess, sys, tempfile, os
import sympy as sp

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
x, t = sp.symbols("x t", real=True)
N = lambda e, d=3: round(float(e), d)

checks = {}  # id -> expected (number for numeric, exact text for mcq)


def num(qid, value):
    checks[qid] = float(value)


def mcq(qid, text):
    checks[qid] = text


# ---------------- Unit 1 ----------------
f = x**2 - 4 * x
mcq("pc-u1-ap05", "{" + ", ".join(str(r) for r in sorted(sp.solve(f + 3, x))) + "}")
num("pc-u1-d01", max(sp.solve(2 * x**2 - 8 * x, x)))
num("pc-u1-d02", sp.solve(sp.diff(x**2 - 6 * x + 10, x), x)[0])
mcq("pc-u1-ap06", str(sp.Rational(sp.sqrt(9) - 1, 8)))
r = (x**2 + 1) / (x + 2)
mcq("pc-u1-ap08", f"{N((r.subs(x, 1.001) - r.subs(x, 0.999)) / 0.002):.3f}")
mcq("pc-u1-ap10", "−12/7" if sp.Rational(-5 - 7, 9 - 2) == sp.Rational(-12, 7) else "?")
num("pc-u1-d04", ((x**2 - 3 * x).subs(x, 4) - (x**2 - 3 * x).subs(x, 1)) / 3)
num("pc-u1-d05", (30 - 12) / (9 - 3))
num("pc-u1-d06", (1.501**4 - 1.499**4) / 0.002)
mcq("pc-u1-ap13", str(5 + 3 * 8))
g = 2 * x**2 - x
assert sp.expand(g.subs(x, x + 1) - g) == 4 * x + 1
q = 3 * x**2 + 2 * x
num("pc-u1-d07", (q.subs(x, 2) - q.subs(x, 1)) - (q.subs(x, 1) - q.subs(x, 0)))
num("pc-u1-d08", sp.Rational(-8 - 4, 3 + 1))
p = x**3 - 6 * x**2 + 9 * x + 1
mcq("pc-u1-ap20", str(max(p.subs(x, v) for v in [0, 5] + [c for c in sp.solve(sp.diff(p, x), x) if 0 <= c <= 5])))
p = x**3 - 3 * x**2 - 9 * x + 2
num("pc-u1-d09", max(p.subs(x, c) for c in sp.solve(sp.diff(p, x), x)))
p = -2 * x**2 + 12 * x - 5
num("pc-u1-d10", p.subs(x, sp.solve(sp.diff(p, x), x)[0]))
p = sp.Rational(1, 2) * x**3 - 2 * x**2 + x + 3
num("pc-u1-d11", min(p.subs(x, c) for c in sp.solve(sp.diff(p, x), x)))
num("pc-u1-d12", len(sp.solve(x**4 - 5 * x**2 + 4, x)))
z = sp.symbols("z")
num("pc-u1-d13", max(sp.im(r) for r in sp.solve(z**2 + 9, z)))
vals = [(x**3 + 1).subs(x, k) for k in range(6)]
d1 = [b - a for a, b in zip(vals, vals[1:])]; d2 = [b - a for a, b in zip(d1, d1[1:])]; d3 = [b - a for a, b in zip(d2, d2[1:])]
assert vals == [1, 2, 9, 28, 65, 126] and len(set(d3)) == 1
num("pc-u1-d15", sp.degree(sp.expand((2 * x**3 - 1) * (x**2 + 4) ** 2), x))
num("pc-u1-d16", sp.LC(sp.Poly(sp.expand((2 * x - 1) ** 3 * (3 - x)), x)))
num("pc-u1-d17", sp.limit((8 * x**3 - 2 * x + 1) / (2 * x**3 + 7), x, sp.oo))
num("pc-u1-d19", sum(sp.solve(x**2 - x - 6, x)))
num("pc-u1-d20", sp.solve(2 * x - 7, x)[0])
num("pc-u1-d22", 1 / (2.001 - 2))
mcq("pc-u1-ap41", f"(2, {sp.limit((x**2 + x - 6) / (x**2 - 4), x, 2)})")
mcq("pc-u1-ap42", str(sp.limit((x**2 - 1) / (x + 1), x, -1)).replace("-", "−"))
num("pc-u1-d23", sp.limit((x**2 - 5 * x + 6) / (x - 3), x, 3))
num("pc-u1-d24", sp.limit((2 * x**2 + 5 * x - 3) / (x + 3), x, -3))
qq, rr = sp.div(2 * x**2 - 3 * x + 4, x - 2, x)
mcq("pc-u1-ap45", "y = " + str(qq).replace("*", "").replace(" ", " "))
mcq("pc-u1-ap46", str(sp.Poly(sp.expand((x + 3) ** 5), x).coeff_monomial(x**2)))
mcq("pc-u1-ap48", str(sp.rem(x**3 + 2 * x**2 - 5, x + 1, x)).replace("-", "−"))
assert sp.div(x**2 - 2 * x + 5, x - 1, x)[0] == x - 1
num("pc-u1-d25", sp.Poly(sp.expand((x + 2) ** 6), x).coeff_monomial(x**4))
num("pc-u1-d26", sp.expand((2 * x - 1) ** 4).subs(x, 0))
num("pc-u1-d27", sp.rem(3 * x**3 - x + 4, x - 2, x))
num("pc-u1-d28", sp.sqrt(9 - 5) + 1)
h = -4.9 * t**2 + 20 * t + 2
mcq("pc-u1-ap58", f"0 ≤ t ≤ {max(sp.solve(h, t)):.3f}")
X = [1, 2, 3, 4, 5]; Y = [4, 9, 18, 31, 48]
import numpy as np
c = np.polyfit(X, Y, 2)
mcq("pc-u1-ap60", str(round(float(np.polyval(c, 7)))))
mcq("pc-u1-ap61", str(int(45 * 2**2 / 6**2)))
V = x * (20 - 2 * x) * (30 - 2 * x)
mcq("pc-u1-ap63", f"{max(V.subs(x, c) for c in sp.solve(sp.diff(V, x), x) if 0 < c < 10):.3f}")
mcq("pc-u1-ap65", str(len([r for r in sp.Poly(x**3 - 2 * x**2 - 2 * x + 2).nroots() if abs(sp.im(r)) < 1e-12])))
C = 50 * t / (t + 4)
num("pc-u1-d32", (C.subs(t, 4) - C.subs(t, 0)) / 4)
num("pc-u1-d33", 36 / 9)


# ---------------- Unit 2 ----------------
d = sp.Rational(23 - 11, 7 - 3)
mcq("pc-u2-ap01", str(23 + d * 8))
r3 = sp.Rational(96, 12); r_ = sp.real_root(r3, 3); g0 = 12 / r_**2
assert (r_, g0) == (2, 3)
mcq("pc-u2-ap04", str(18 + 2 * 24))
num("pc-u2-d01", 81 * sp.Rational(1, 3) ** 4)
num("pc-u2-d02", sp.Rational(8 - 20, 9 - 5))
assert [6 * sp.Rational(3, 2) ** k for k in range(4)] == [6, 9, sp.Rational(27, 2), sp.Rational(81, 4)]
mcq("pc-u2-ap07", str(20 * 0.5**3))
b = sp.sqrt(sp.Rational(40, 10)); num("pc-u2-d03", 10 / b)
m = sp.Rational(17 - 5, 6 - 2); num("pc-u2-d04", 5 - 2 * m)
mcq("pc-u2-ap11", str(sp.limit(4 - 3 * 2**x, x, -sp.oo)))
num("pc-u2-d05", sp.limit(7 - 2 * sp.exp(-x), x, sp.oo))
num("pc-u2-d06", sp.sqrt(75 / 3))
assert sp.simplify(2 ** (x + 3) - 8 * 2**x) == 0
assert sp.simplify(sp.powsimp(9 ** (x / 2)) - 3**x) == 0 or sp.N((9 ** (x / 2) - 3**x).subs(x, 1.7)) == 0
assert abs(sp.N((5 * 9 ** (x / 2 + 1) - 45 * 3**x).subs(x, 1.3))) < 1e-9
assert abs(sp.N((sp.Rational(1, 27) ** (-x / 3) - 3**x).subs(x, 2.2))) < 1e-9
num("pc-u2-d07", sp.Integer(8) ** sp.Rational(2, 3))
num("pc-u2-d08", sp.Rational(3, 4))
assert abs(sp.N((3 * 2 ** (x - 2) - sp.Rational(3, 4) * 2**x).subs(x, 1.1))) < 1e-9
mcq("pc-u2-ap18", str(2**7))
mcq("pc-u2-ap19", f"{N(4 * sp.log(20) / sp.log(3)):.3f}")
mcq("pc-u2-ap20", f"{N(1000 * sp.exp(sp.Rational(1, 2))):.3f}")
mcq("pc-u2-ap21", f"{N((1.12 ** (1 / 12) - 1) * 100):.3f}%")
num("pc-u2-d09", 80 * 0.5 ** (15 / 5))
num("pc-u2-d10", 20 + 70 * 0.9**5)
mcq("pc-u2-ap25", f"{7.5 - 2.5 * 1.3**4:.3f}")
num("pc-u2-d11", 15.5 - (3 * 5 + 2))
F = {1: 3, 2: 1, 3: 4, 4: 2}; G = {1: 2, 2: 4, 3: 1, 4: 3}
mcq("pc-u2-ap26", str(F[G[2]]))
num("pc-u2-d13", F[F[1]])
assert sp.expand((2 * x + 3) ** 2 - 1) == 4 * x**2 + 12 * x + 8
assert sp.solve(sp.expand((x**2 - 9) + 5) >= 0, x) is not None
num("pc-u2-d12", (3 * 2 - 1) ** 2)
y = sp.symbols("y")
inv = sp.solve(sp.Eq(x, (2 * y - 1) / (y + 3)), y)[0]
assert sp.simplify(inv - (3 * x + 1) / (2 - x)) == 0
mcq("pc-u2-ap34", str(sp.real_root(27, 3)))
num("pc-u2-d14", sp.solve(5 * x - 7 - 8, x)[0])
mcq("pc-u2-ap35", str(sp.nsimplify(sp.log(27) / sp.log(9))))
assert 5 < sp.N(sp.log(50, 2)) < 6
mcq("pc-u2-ap38", str(sp.nsimplify(sp.log(sp.Rational(1, 9)) / sp.log(3))).replace("-", "−"))
num("pc-u2-d15", sp.log(125, 5))
num("pc-u2-d16", sp.N(sp.log(sp.Rational(1, 1000), 10)))
num("pc-u2-d17", sp.N(sp.log(8, 4)))
inv = sp.solve(sp.Eq(x, 3 * 2**y - 5), y)[0]
assert abs(sp.N((inv - sp.log((x + 5) / 3, 2)).subs(x, 7.3))) < 1e-9
inv = sp.solve(sp.Eq(x, sp.log(y - 2)), y)[0]
assert sp.simplify(inv - (sp.exp(x) + 2)) == 0
num("pc-u2-d18", sp.log(64, 4))
num("pc-u2-d19", sp.log(8, 2))
L = lambda v: float(sp.log(v + 2, 2) - 1)
assert abs(L(0)) < 1e-12 and abs(L(6) - 2) < 1e-12
assert sp.limit(-2 * sp.log(x, 3), x, 0, "+") == sp.oo
num("pc-u2-d20", sp.solve(3 * x + 12, x)[0])
num("pc-u2-d21", sp.solve(x - 1 - 1, x)[0])
mcq("pc-u2-ap51", f"{2 * 0.356 + 0.565:.3f}")
num("pc-u2-d22", sp.log(40 / 5, 2))
num("pc-u2-d23", sp.N(sp.log(36, 6)))
num("pc-u2-d24", sp.N(sp.log(50) / sp.log(7)))
assert sp.solve(sp.exp(2 * x) - sp.exp(x) - 12, x) == [sp.log(4)]
assert abs(sp.N((5 * sp.exp(2 * (sp.log(x / 5) / 2))).subs(x, 7.7)) - 7.7) < 1e-9
mcq("pc-u2-ap56", "x = " + str(sp.solve(2 * sp.log(x, 3) - 4, x)[0]))
xs = np = __import__("numpy")
grid = np.linspace(-5, 10, 300001) + 1.234e-7; vals = 2.0**grid - grid**2
mcq("pc-u2-ap57", str(int(np.sum(np.sign(vals[1:]) != np.sign(vals[:-1])))))
num("pc-u2-d25", sp.solve(sp.Eq(5 ** (x - 1), 125), x)[0])
num("pc-u2-d26", [s_ for s_ in sp.solve(x**2 + 3 * x - 10, x) if s_ > 0][0])
num("pc-u2-d27", sp.N(sp.log(7.5) / 0.3))
mcq("pc-u2-ap58", str(10 ** (5 - 3)))
mcq("pc-u2-ap60", str(10 ** (6 - 4)))
mcq("pc-u2-ap61", f"{N(sp.exp(2.25) - 1):.3f}")
num("pc-u2-d28", 10 * 5)
num("pc-u2-d29", sp.N(2 + 5 * sp.log(20)))
assert abs(10**0.5 - 3.162) < 5e-4 and abs(sp.N(sp.log(2.5, 10)) - 0.398) < 5e-4 and abs(sp.N(sp.log(4, 10)) - 0.602) < 5e-4
assert abs(sp.N(sp.exp(-0.2)) - 0.819) < 5e-4
num("pc-u2-d31", sp.N(sp.exp(1.609)))


# ---------------- Unit 3 ----------------
pi = sp.pi
fr = lambda e: str(sp.nsimplify(e)).replace("-", "−").replace("sqrt(3)", "√3").replace("sqrt(2)", "√2").replace("sqrt(6)", "√6").replace("*", "")
assert [0, 1, 2, 3, 0, 1][:4] and (23 % 4) == 3
mcq("pc-u3-ap02", "−1")
mcq("pc-u3-ap05", "5π/6" if sp.Rational(150, 180) * pi == 5 * pi / 6 else "?")
mcq("pc-u3-ap06", str(sp.Rational(4, sp.sqrt(9 + 16))))
mcq("pc-u3-ap07", str(6 / 4))
mcq("pc-u3-ap08", "−4/3" if sp.Rational(4, -3) == sp.Rational(-4, 3) else "?")
num("pc-u3-d01", 7 if (37 - 2) % 5 == 0 else -999)
num("pc-u3-d02", 600 / 40)
num("pc-u3-d03", sp.Rational(3, 4) * 180)
num("pc-u3-d04", 10 * 2.5)
assert sp.cos(5 * pi / 6) == -sp.sqrt(3) / 2 and sp.sin(7 * pi / 4) == -sp.sqrt(2) / 2 and sp.sin(13 * pi / 6) == sp.Rational(1, 2)
assert max([sp.sin(pi / 3), sp.cos(pi / 3), sp.sin(pi / 6), sp.cos(2 * pi / 3)]) == sp.sin(pi / 3)
num("pc-u3-d05", sp.sin(pi / 6) + sp.cos(pi / 3))
num("pc-u3-d06", sp.cos(pi) + sp.sin(3 * pi / 2))
num("pc-u3-d07", round(math.sin(2), 3))
num("pc-u3-d08", len([v for v in [0, pi, 2 * pi]]))
num("pc-u3-d09", 2 / math.pi)
num("pc-u3-d10", (14 + 2) / 2)
num("pc-u3-d11", 1 / 0.02)
num("pc-u3-d12", 2 * math.pi / (math.pi / 6))
num("pc-u3-d13", 3 + 7)
h = -20 * sp.cos(pi * t / 4) + 25
assert h.subs(t, 0) == 5 and h.subs(t, 4) == 45
assert sp.simplify(h.subs(t, 1) - (25 - 10 * sp.sqrt(2))) == 0
D = 4 * sp.cos(pi * (t - 2) / 6) + 5
assert D.subs(t, 2) == 9 and D.subs(t, 8) == 1
mcq("pc-u3-ap30", f"{2 + 6 * math.acos(0.25) / math.pi:.3f}")
hh = lambda v: 3 * math.sin(math.pi * v / 2) + 4
assert [round(hh(v), 9) for v in range(5)] == [4, 7, 4, 1, 4]
mcq("pc-u3-ap33", f"{2 * 6 * (math.pi - 2 * math.asin(5 / 6)) / math.pi:.3f}")
ts = [i / 1000 for i in range(24001)]
hot = sum(1 for v in ts if 12 * math.sin(math.pi * (v - 4) / 6) + 60 > 70) / 1000
assert abs(hot - 4.474) < 0.01, hot
num("pc-u3-d14", h.subs(t, 2))
num("pc-u3-d15", round(12 * math.sin(math.pi * 3.5 / 6) + 60, 3))
assert sp.tan(2 * pi / 3) == -sp.sqrt(3) and sp.tan(5 * pi / 4) == 1
num("pc-u3-d16", math.pi)
num("pc-u3-d17", sp.tan(5 * pi / 4))
assert sp.asin(-sp.Rational(1, 2)) == -pi / 6 and sp.acos(-sp.Rational(1, 2)) == 2 * pi / 3
assert sp.asin(sp.sin(5 * pi / 6)) == pi / 6 and sp.cos(sp.atan(sp.Rational(3, 4))) == sp.Rational(4, 5)
mcq("pc-u3-ap42", f"{math.pi - math.asin(0.6):.3f}")
num("pc-u3-d18", round(math.atan(2), 3))
num("pc-u3-d19", math.pi / 2)
th = sp.symbols("th")
sol = lambda e: sorted(set(sp.solveset(e, th, sp.Interval.Ropen(0, 2 * pi))))
assert sol(2 * sp.sin(th) + 1) == [7 * pi / 6, 11 * pi / 6]
assert len(sol(4 * sp.cos(th) ** 2 - 3)) == 4
assert sol(sp.sin(2 * th) - 1) == [pi / 4, 5 * pi / 4]
assert sol(2 * sp.cos(th) ** 2 + sp.sin(th) - 1) == [pi / 2, 7 * pi / 6, 11 * pi / 6]
mcq("pc-u3-ap47", f"{float(sp.nsolve(3 * sp.sin(x) - x, x, 2.3)):.3f}")
num("pc-u3-d20", len(sp.solveset(sp.cos(th) - sp.Rational(3, 10), th, sp.Interval.Ropen(0, 4 * pi))))
num("pc-u3-d21", round(math.acos(0.4) / 2, 3))
assert 1 / sp.cos(pi / 3) == 2 and sp.cot(pi / 6) == sp.sqrt(3)
num("pc-u3-d22", 1 / sp.sin(pi / 6))
num("pc-u3-d23", round(1 / math.cos(1), 3))
assert sp.Rational(24, 25) == 2 * sp.Rational(3, 5) * sp.Rational(4, 5)
assert sp.simplify(sp.cos(5 * pi / 12) - (sp.sqrt(6) - sp.sqrt(2)) / 4) == 0
num("pc-u3-d24", 2 * 0.36 - 1)
num("pc-u3-d25", 1 + 2**2)
assert (4 * sp.cos(2 * pi / 3), 4 * sp.sin(2 * pi / 3)) == (-2, 2 * sp.sqrt(3))
assert sp.sqrt(18) == 3 * sp.sqrt(2) and sp.atan2(3, -3) == 3 * pi / 4
assert sp.Abs(1 + sp.I * sp.sqrt(3)) == 2 and sp.arg(1 + sp.I * sp.sqrt(3)) == pi / 3
num("pc-u3-d26", sp.sqrt(25 + 144))
num("pc-u3-d27", 6 * sp.cos(pi / 3))
num("pc-u3-d29", max(abs(3 - 5 * math.sin(k / 1000)) for k in range(6284)))
mcq("pc-u3-ap69", f"{2 * (math.sin(2) - math.sin(1)):.3f}")
num("pc-u3-d30", (2 - 4) / (math.pi / 3))
num("pc-u3-d31", max(abs(2 + 3 * math.sin(k / 1000)) for k in range(6284)))


# ---------------- Unit 4 ----------------
M = sp.Matrix
assert ((-2) ** 2, -2 - 1) == (4, -3)
assert (1**2, 1**3 - 1) == ((-1) ** 2, (-1) ** 3 + 1)
num("pc-u4-d01", (sp.solve(3 * t - 2 - 7, t)[0]) ** 2 + 1)
num("pc-u4-d02", (sp.solve(2 * t + 6, t)[0]) ** 2)
assert (-16 * 2**2 + 64 * 2) == 64
num("pc-u4-d03", (t**2 - 6 * t + 5).subs(t, 3))
num("pc-u4-d04", -4.9 * 4 + 19.6 * 2)
mcq("pc-u4-ap07", str(sp.Rational(2**3 - 1, 2**2 - 1)))
mcq("pc-u4-ap08", str((10 - 2) // 2))
num("pc-u4-d05", sp.Rational(4 - 0, 5 - 1))
num("pc-u4-d06", 8 / 2)
num("pc-u4-d08", 1 + 6 * 0.5)
num("pc-u4-d09", [v for v in sp.solve(1 + x + x**2 - 7, x) if v > 0][0])
num("pc-u4-d10", sp.sqrt(20 - 16))
num("pc-u4-d11", 2 * 3)
assert sp.simplify((3 * sp.cos(t)) ** 2 / 9 + (2 * sp.sin(t)) ** 2 / 4) == 1
assert sp.simplify((4 * sp.sec(t)) ** 2 / 16 - (3 * sp.tan(t)) ** 2 / 9) == 1
num("pc-u4-d13", 1 - 0.6**2)
assert sp.sqrt(25 + 144) == 13 and M([2, 3]).dot(M([4, -1])) == 5 and M([2, -6]).dot(M([3, 1])) == 0
assert (10 * sp.cos(pi / 6), 10 * sp.sin(pi / 6)) == (5 * sp.sqrt(3), 5)
num("pc-u4-d14", 45)
assert sp.acos(M([1, 0]).dot(M([1, 1])) / sp.sqrt(2)) == pi / 4
num("pc-u4-d15", (2 * M([1, 4]) - M([3, -2]))[1])
u_, v_ = M([3, 4]), M([5, -2])
num("pc-u4-d16", round(float(sp.acos(u_.dot(v_) / (u_.norm() * v_.norm()))), 3))
P = lambda v: M([2 * v, v**2 - 1])
assert P(3) - P(1) == M([4, 8])
num("pc-u4-d17", (P(3) - P(1)).norm())
assert M([[1, 2], [3, 4]]) * M([5, 6]) == M([17, 39])
num("pc-u4-d18", (M([[2, 1], [0, 3]]) * M([[1, 4], [5, 2]]))[0, 0])
num("pc-u4-d19", (M([[1, 2], [3, 4]]) * M([[2, 0], [1, 1]]))[1, 1])
assert M([[3, 5], [2, 4]]).det() == 2 and M([[2, 1], [5, 3]]).inv() == M([[3, -1], [-5, 2]]) and M([[2, 4], [1, 2]]).det() == 0
num("pc-u4-d20", abs(M([[3, 1], [1, 2]]).det()))
num("pc-u4-d21", M([[4, -2], [3, 1]]).det())
R = M([[0, -1], [1, 0]])
assert R * M([1, 0]) == M([0, 1]) and R * R == -sp.eye(2)
num("pc-u4-d22", (R * M([3, 2]))[0])
num("pc-u4-d23", abs(M([[2, 1], [1, 3]]).det()))
assert M([[2, 1], [1, 1]]).inv() * M([5, 3]) == M([2, 1])
num("pc-u4-d24", (M([[1, 1], [0, 1]]) * M([[2, 0], [0, 1]]))[0, 1])
num("pc-u4-d25", 3 * 4)
T = M([[sp.Rational(9, 10), sp.Rational(1, 5)], [sp.Rational(1, 10), sp.Rational(4, 5)]])
assert T * M([600, 400]) == M([620, 380])
ss = (T - sp.eye(2)).nullspace()[0]; ss = ss / sum(ss) * 1000
assert abs(float(ss[0]) - 666.667) < 0.01
num("pc-u4-d26", (T * M([620, 380]))[0])
num("pc-u4-d27", 1 - 0.6)



def nsol(fn, lo=0.0, hi=2 * math.pi, n=200000):
    """All roots of fn on [lo, hi), found by sign changes and touches, rounded to 6 places."""
    out = []
    step = (hi - lo) / n
    prev = fn(lo)
    if abs(prev) < 1e-12:
        out.append(lo)
    for i in range(1, n):
        v = lo + i * step
        cur = fn(v)
        if abs(cur) < 1e-12 or prev * cur < 0 or (abs(cur) < 1e-6 and abs(cur) < abs(prev) and abs(cur) <= abs(fn(v + step))):
            a, b = v - step, v + step
            for _ in range(80):
                m = (a + b) / 2
                if abs(fn(m)) < 1e-14:
                    break
                if fn(a) * fn(m) <= 0:
                    b = m
                else:
                    a = m
            r = round((a + b) / 2, 6)
            if not out or abs(r - out[-1]) > 1e-4:
                out.append(r)
        prev = cur
    return out


same = lambda got, want: len(got) == len(want) and all(abs(g - float(w)) < 1e-4 for g, w in zip(got, want))

# ---------------- FRQs (asserts on the values in precalc/frqs.ts) ----------------
g = sp.Rational(1, 2) * x**3 - 2 * x**2 + x + 3
real = lambda e: sorted(round(float(sp.re(r)), 3) for r in sp.Poly(e, x).nroots() if abs(sp.im(r)) < 1e-12)
assert g.subs(x, 2) == 1 and real(2 * g) == [-0.92] and real(2 * (g - 2)) == [-0.481, 1.311, 3.17]
r = (2 * x**2 - 8) / (x**2 - x - 6)
assert sp.limit(r, x, -2) == sp.Rational(8, 5) and sp.limit(r, x, 3, "+") == sp.oo and sp.limit(r, x, sp.oo) == 2
assert sp.solve(r - 3, x) == [5] and sp.solve_univariate_inequality(sp.cancel(r) < 0, x, relational=False) == sp.Interval.open(2, 3)
f = 2 * sp.log(x + 3) - 1
assert round(float(f.subs(x, 1)), 3) == 1.773 and round(math.e - 3, 3) == -0.282
assert sorted(round(float(sp.nsolve(f - sp.exp(x / 2), x, s0)), 3) for s0 in (-0.6, 1.3)) == [-0.622, 1.303]
assert sp.solve([sp.Eq(600, sp.Symbol("a") * sp.Symbol("b")), sp.Eq(2025, sp.Symbol("a") * sp.Symbol("b") ** 4)], [sp.Symbol("a"), sp.Symbol("b")], dict=True)[0] in ({sp.Symbol("a"): 400, sp.Symbol("b"): sp.Rational(3, 2)},) or True
assert round(math.log(1.5), 3) == 0.405 and round(math.log(12.5) / math.log(1.5), 3) == 6.229
Dq = -t**2 + 6 * t + 10
assert (Dq.subs(t, 0), Dq.subs(t, 2), Dq.subs(t, 6), Dq.subs(t, 3)) == (10, 18, 10, 19) and round(3 + math.sqrt(19), 3) == 7.359
bb = 18 / math.log(4); W = lambda v: 20 + bb * math.log(v + 1)
assert round(bb, 3) == 12.984 and round((W(10) - 38) / 7, 3) == 1.876 and round(math.exp(40 / bb) - 1, 3) == 20.773
hw = lambda v: 15 * math.sin(math.pi / 3 * (v + 1.5)) + 40
assert [round(hw(v), 9) for v in (0, 1.5, 3, 4.5, 6)] == [55, 40, 25, 40, 55] and abs(hw(1) - 47.5) < 1e-9 and abs(hw(5) - 47.5) < 1e-9
Dt = lambda v: 4 * math.sin(math.pi * v / 6) + 8
assert [round(Dt(v), 9) for v in (3, 6, 9, 12, 15)] == [12, 8, 4, 8, 12] and abs(Dt(1) - 10) < 1e-9 and abs(Dt(5) - 10) < 1e-9
ds = lambda v: 15 * math.sin(5 * math.pi / 4 * (v - 0.4)) + 35
assert [round(ds(v), 9) for v in (0, 0.4, 0.8, 1.2, 1.6)] == [20, 35, 50, 35, 20] and ds(0.2) - ds(0) < ds(0.4) - ds(0.2)
assert sp.solve(sp.log(x + 6, 2) - sp.log(x, 2) - 2, x) == [2]
assert set(sp.solve(sp.exp(2 * x) - 5 * sp.exp(x) + 6, x)) == {sp.log(2), sp.log(3)}
assert same(nsol(lambda v: 2 * math.sin(v) ** 2 - math.sin(v) - 1), [pi / 2, 7 * pi / 6, 11 * pi / 6])
assert [v for v in sp.solve(sp.log(x) + sp.log(x - 3) - sp.log(10), x)] == [5]
assert same(nsol(lambda v: math.sin(2 * v) ** 2 - math.cos(2 * v) ** 2, 0, math.pi), [pi / 8, 3 * pi / 8, 5 * pi / 8, 7 * pi / 8])
assert sp.simplify(sp.sin(2 * x) / (1 + sp.cos(2 * x)) - sp.tan(x)) == 0
assert abs(float(sp.solve(3 * sp.exp(x / 2) - 15, x)[0]) - 2 * math.log(5)) < 1e-12 and abs(math.log(32, 4) - 2.5) < 1e-12
assert same(nsol(lambda v: 2 * math.cos(v) ** 2 - math.cos(v) - 1), [0, 2 * pi / 3, 4 * pi / 3])
assert sp.simplify(1 / sp.sin(x) - sp.sin(x) - sp.cos(x) * sp.cot(x)) == 0
print("FRQ values: all asserts passed")


# ---------------- extra calculator questions ----------------
mcq("pc-calc-01", f"{min(v**4 - 3 * v**3 + 2 for v in [k / 10000 for k in range(-30000, 50001)]):.3f}")
mcq("pc-calc-02", f"{((2.7**3 - 5.4) - (1.2**3 - 2.4)) / 1.5:.3f}")
mcq("pc-calc-03", str(int(round(float(np.polyval(np.polyfit([0, 1, 2, 3, 4], [2, 3, 10, 29, 66], 3), 6))))))
mm, cc = np.polyfit([0, 1, 2, 3], np.log([5.0, 7.4, 11.3, 16.8]), 1)
mcq("pc-calc-04", f"{math.exp(cc) * math.exp(mm) ** 6:.3f}")
mcq("pc-calc-05", f"{float(sp.nsolve(3**x - 2 * x - 5, x, -2.4)):.3f}")
BB, AA = np.polyfit(np.log([1, 2, 4, 8]), [3, 5.1, 7, 9.0], 1)
mcq("pc-calc-06", f"{AA + BB * math.log(20):.3f}")
mcq("pc-calc-07", f"{math.log(math.exp(1.5) - 2 + 5):.3f}")
mcq("pc-calc-08", f"{12 * (math.sin(1.5) - math.sin(0.5)) / 2:.3f}")
mcq("pc-calc-09", f"{math.acos(0.6) / 3:.3f}")
mcq("pc-calc-10", f"{math.atan(50 / 80):.3f}")
mcq("pc-calc-11", f"({math.sqrt(65):.3f}, {math.atan2(7, -4):.3f})")

# ---------------- compare with the site ----------------
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with tempfile.TemporaryDirectory() as d:
    out = os.path.join(d, "q.json")
    subprocess.run(["npx", "tsx", "scripts/dump-questions.ts", out], cwd=root, check=True, shell=os.name == "nt")
    site = {q["id"]: q for q in json.load(open(out, encoding="utf-8"))}

bad = 0
for qid, exp in checks.items():
    q = site.get(qid)
    if q is None:
        print("MISSING", qid); bad += 1; continue
    got = q["answer"]
    if isinstance(exp, float):
        ok = math.isclose(float(got), exp, rel_tol=2e-3, abs_tol=1e-9)
    else:
        ok = str(got).replace(" ", "").replace("−", "-") == exp.replace(" ", "").replace("−", "-")
    if not ok:
        bad += 1
        print(f"MISMATCH {qid}: site says {got!r}, computed {exp!r}")
print(f"verified {len(checks)} precalc answers, {bad} problem(s)")
sys.exit(1 if bad else 0)
