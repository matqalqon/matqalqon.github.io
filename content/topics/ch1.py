# Chapter 1. Each topic is T(...) (title, why, theory, worked examples) followed by
# M(...) (history, real-life uses, more worked examples). Every example has a SymPy chk.
# 1.1 is the full 80-minute lesson (teacher review): 12 examples (two per subsection; the teacher asked for 10-12 in the whole topic), each tagged with its subsection (sec='1.1.x');
# the per-subsection theory is in sections.py.
from ._base import *   # SymPy, the symbols x, y, z, t, n, k, r_, th_, ph_, and T() / M()
_w = symbols('w')      # a complex unknown for equations

# ---------------- I. Complex numbers ----------------
T(id='1.1', ch=1, pg=6, les=[], sc='complex', col='#7c5cff',
  t=("Kompleks son", "Комплексное число", "Complex number"),
  sub=("Tekislikdagi son va burilish", "Число на плоскости и поворот", "A number on a plane, and a turn"),
  why=("Kompleks sonlar haqiqiy sonlarni shunday kengaytiradiki, har qanday kvadrat (umuman, har qanday ko'phad) tenglama ildizga ega bo'ladi. Bitta kompleks son ikki ma'lumotni — kattalik va yo'nalishni (burchakni) — birga saqlaydi, shuning uchun u bir vaqtda nuqta, vektor, burilish va tebranishni tasvirlaydi. Shu sababli aylanadigan yoki tebranadigan hamma narsa — o'zgaruvchan tok, tovush va radio to'lqinlari, yorug'lik, kvant mexanikasi, grafikadagi burilishlar — kompleks sonlar tilida yoziladi. Matematik analizda Eyler formulasi ko'rsatkichli funksiyani sinus va kosinus bilan bog'laydi va keyinchalik integrallar hamda differensial tenglamalarni ancha soddalashtiradi.",
       "Комплексные числа расширяют действительные так, что любое квадратное (и вообще любое алгебраическое) уравнение имеет корни. Одно комплексное число хранит сразу две величины — размер и направление (угол), поэтому оно описывает одновременно точку, вектор, поворот и колебание. Поэтому всё, что вращается или колеблется — переменный ток, звук и радиоволны, свет, квантовая механика, повороты в графике, — записывают на языке комплексных чисел. В анализе формула Эйлера связывает показательную функцию с синусом и косинусом и потом сильно упрощает интегралы и дифференциальные уравнения.",
       "Complex numbers extend the real numbers so that every quadratic (indeed every polynomial) equation has roots. One complex number carries two pieces of information at once, a size and a direction (an angle), so it describes a point, a vector, a rotation and an oscillation all at the same time. That is why everything that turns or oscillates, from alternating current, sound and radio waves and light to quantum mechanics and rotations in graphics, is written in the language of complex numbers. In calculus, Euler's formula links the exponential function with sine and cosine, which later makes many integrals and differential equations much simpler."),
  th=[(r"Algebraik shakl: $z=a+bi$, bunda $i^2=-1$; $a=\mathrm{Re}\,z$, $b=\mathrm{Im}\,z$.", r"Алгебраическая форма: $z=a+bi$, где $i^2=-1$; $a=\mathrm{Re}\,z$, $b=\mathrm{Im}\,z$.", r"Algebraic form: $z=a+bi$ with $i^2=-1$; $a=\mathrm{Re}\,z$, $b=\mathrm{Im}\,z$."),
      (r"Modul va argument: $|z|=r=\sqrt{a^2+b^2}$, $\tan\varphi=\dfrac{b}{a}$.", r"Модуль и аргумент: $|z|=r=\sqrt{a^2+b^2}$, $\tan\varphi=\dfrac{b}{a}$.", r"Modulus and argument: $|z|=r=\sqrt{a^2+b^2}$, $\tan\varphi=\dfrac{b}{a}$."),
      (r"Trigonometrik va ko'rsatkichli shakl: $z=r(\cos\varphi+i\sin\varphi)=re^{i\varphi}$ (Eyler formulasi).", r"Тригонометрическая и показательная форма: $z=r(\cos\varphi+i\sin\varphi)=re^{i\varphi}$ (формула Эйлера).", r"Trigonometric and exponential form: $z=r(\cos\varphi+i\sin\varphi)=re^{i\varphi}$ (Euler's formula)."),
      (r"Ko'paytirishda modullar ko'paytiriladi, argumentlar qo'shiladi. Muavr formulasi: $z^n=r^n(\cos n\varphi+i\sin n\varphi)$.", r"При умножении модули перемножаются, аргументы складываются. Формула Муавра: $z^n=r^n(\cos n\varphi+i\sin n\varphi)$.", r"When multiplying, moduli multiply and arguments add. De Moivre: $z^n=r^n(\cos n\varphi+i\sin n\varphi)$.")],
  ex=[
   # 1.1.1
   dict(sec='1.1.1', q=(r"$z=-3+2i$: $\mathrm{Re}\,z$, $\mathrm{Im}\,z$, $\bar z$ va $-z$ ni toping (darslik, 1.1.1-misol).", r"$z=-3+2i$: найдите $\mathrm{Re}\,z$, $\mathrm{Im}\,z$, $\bar z$ и $-z$ (учебник, пример 1.1.1).", r"$z=-3+2i$: find $\mathrm{Re}\,z$, $\mathrm{Im}\,z$, $\bar z$ and $-z$ (textbook, example 1.1.1)."),
        s=[r"$\mathrm{Re}\,z=-3,\quad \mathrm{Im}\,z=2$", (r"Qo'shma son: mavhum qism ishorasini o'zgartiramiz: $\bar z=-3-2i$", r"Сопряжённое: меняем знак мнимой части: $\bar z=-3-2i$", r"Conjugate: change the sign of the imaginary part: $\bar z=-3-2i$"),
           (r"Qarama-qarshi son: ikkala ishorani o'zgartiramiz: $-z=3-2i$", r"Противоположное: меняем оба знака: $-z=3-2i$", r"Opposite: change both signs: $-z=3-2i$")],
        a=r"$-3;\ 2;\ -3-2i;\ 3-2i$", chk=lambda: re(-3+2*I) == -3 and im(-3+2*I) == 2 and conjugate(-3+2*I) == -3-2*I and -(-3+2*I) == 3-2*I),
   dict(sec='1.1.1', q=(r"$(2x-1)+(y+3)i=5-i$ tenglikdan $x$ va $y$ ni toping.", r"Найдите $x$ и $y$ из равенства $(2x-1)+(y+3)i=5-i$.", r"Find $x$ and $y$ from $(2x-1)+(y+3)i=5-i$."),
        s=[(r"Haqiqiy qismlar teng: $2x-1=5$", r"Действительные части равны: $2x-1=5$", r"Real parts are equal: $2x-1=5$"), (r"Mavhum qismlar teng: $y+3=-1$", r"Мнимые части равны: $y+3=-1$", r"Imaginary parts are equal: $y+3=-1$")],
        a=r"$x=3,\ y=-4$", chk=lambda: solve([2*x-1-5, y+3+1], [x, y]) == {x: 3, y: -4}),
   # 1.1.2
   dict(sec='1.1.2', q=(r"$z=\sqrt3-i$ ni trigonometrik shaklda yozing (darslik, 1.1.4-misol)", r"Запишите $z=\sqrt3-i$ в тригонометрической форме (учебник, пример 1.1.4)", r"Write $z=\sqrt3-i$ in trigonometric form (textbook, example 1.1.4)"),
        s=[r"$x=\sqrt3,\ y=-1,\ r=\sqrt{(\sqrt3)^2+(-1)^2}=\sqrt4=2$", (r"$x>0,\ y<0 \Rightarrow \varphi=2\pi+\mathrm{arctg}\,\dfrac{y}{x}=2\pi-\dfrac{\pi}{6}=\dfrac{11\pi}{6}$", r"$x>0,\ y<0 \Rightarrow \varphi=2\pi+\mathrm{arctg}\,\dfrac{y}{x}=2\pi-\dfrac{\pi}{6}=\dfrac{11\pi}{6}$", r"$x>0,\ y<0 \Rightarrow \varphi=2\pi+\arctan\dfrac{y}{x}=2\pi-\dfrac{\pi}{6}=\dfrac{11\pi}{6}$")],
        a=r"$z=2\left(\cos\dfrac{11\pi}{6}+i\sin\dfrac{11\pi}{6}\right)$", chk=lambda: Abs(sqrt(3)-I) == 2 and simplify(arg(sqrt(3)-I) + 2*pi - Rational(11,6)*pi) == 0 and simplify(2*(cos(Rational(11,6)*pi) + I*sin(Rational(11,6)*pi)) - (sqrt(3)-I)) == 0),
   dict(sec='1.1.2', q=(r"$z=3+4i$ ning moduli va argumentini toping.", r"Найдите модуль и аргумент $z=3+4i$.", r"Find the modulus and argument of $z=3+4i$."),
        s=[r"$r=\sqrt{3^2+4^2}=\sqrt{25}=5$", (r"$x>0,\ y>0$ — I chorak: $\varphi=\mathrm{arctg}\,\dfrac43\approx53{,}13^\circ$", r"$x>0,\ y>0$ — I четверть: $\varphi=\mathrm{arctg}\,\dfrac43\approx53{,}13^\circ$", r"$x>0,\ y>0$, quadrant I: $\varphi=\arctan\dfrac43\approx53{,}13^\circ$")],
        a=r"$|z|=5,\ \varphi=\mathrm{arctg}\,\dfrac43\approx53{,}13^\circ$", chk=lambda: Abs(3+4*I) == 5 and simplify(arg(3+4*I) - atan(Rational(4, 3))) == 0 and abs(float(atan(Rational(4, 3))*180/pi) - 53.13) < .005),
   # 1.1.3
   dict(sec='1.1.3', q=(r"$z_1=2-i,\ z_2=2+3i$: $z_1+z_2$, $z_1-z_2$ va $|z_1-z_2|$ (darslik, 1.1.5-misol).", r"$z_1=2-i,\ z_2=2+3i$: $z_1+z_2$, $z_1-z_2$ и $|z_1-z_2|$ (учебник, пример 1.1.5).", r"$z_1=2-i,\ z_2=2+3i$: $z_1+z_2$, $z_1-z_2$ and $|z_1-z_2|$ (textbook, example 1.1.5)."),
        s=[r"$z_1+z_2=(2+2)+(-1+3)i=4+2i$", r"$z_1-z_2=(2-2)+(-1-3)i=-4i$", r"$|z_1-z_2|=\sqrt{0^2+(-4)^2}=4$"],
        a=r"$4+2i;\ -4i;\ 4$", chk=lambda: (2-I)+(2+3*I) == 4+2*I and (2-I)-(2+3*I) == -4*I and Abs((2-I)-(2+3*I)) == 4),
   dict(sec='1.1.3', q=(r"$\dfrac{1+i}{2-2i}$ ni hisoblang (darslik, 1.1.7-misol).", r"Вычислите $\dfrac{1+i}{2-2i}$ (учебник, пример 1.1.7).", r"Compute $\dfrac{1+i}{2-2i}$ (textbook, example 1.1.7)."),
        s=[r"$=\dfrac{(1+i)(2+2i)}{(2-2i)(2+2i)}$", r"$=\dfrac{2+2i+2i+2i^2}{4+4}=\dfrac{4i}{8}$"], a=r"$\dfrac{i}{2}$", chk=lambda: simplify((1+I)/(2-2*I)) == I/2),
   # 1.1.4
   dict(sec='1.1.4', q=(r"$(1+i)^{10}$ ni Muavr formulasi bilan hisoblang (darslik, 1.1.10-misol).", r"Вычислите $(1+i)^{10}$ по формуле Муавра (учебник, пример 1.1.10).", r"Compute $(1+i)^{10}$ with De Moivre's formula (textbook, example 1.1.10)."),
        s=[r"$1+i=\sqrt2\left(\cos\dfrac{\pi}{4}+i\sin\dfrac{\pi}{4}\right)$", r"$(1+i)^{10}=(\sqrt2)^{10}\left(\cos\dfrac{10\pi}{4}+i\sin\dfrac{10\pi}{4}\right)=32\left(\cos\dfrac{\pi}{2}+i\sin\dfrac{\pi}{2}\right)$"],
        a=r"$32i$", chk=lambda: expand((1+I)**10) == 32*I),
   dict(sec='1.1.4', q=(r"$z^3+8=0$ tenglamani yeching.", r"Решите уравнение $z^3+8=0$.", r"Solve $z^3+8=0$."),
        s=[r"$z^3=-8=8(\cos\pi+i\sin\pi)$", r"$z_k=2\left(\cos\dfrac{\pi+2k\pi}{3}+i\sin\dfrac{\pi+2k\pi}{3}\right),\ k=0,1,2$", r"$z_0=2\left(\cos\dfrac{\pi}{3}+i\sin\dfrac{\pi}{3}\right)=1+\sqrt3\,i,\quad z_1=2(\cos\pi+i\sin\pi)=-2,\quad z_2=1-\sqrt3\,i$"],
        a=r"$1+\sqrt3\,i;\ -2;\ 1-\sqrt3\,i$", chk=lambda: set(solve(_w**3+8, _w)) == {-2, 1+sqrt(3)*I, 1-sqrt(3)*I}),
   # 1.1.5
   dict(sec='1.1.5', q=(r"$1+i$ va $-i$ ni ko'rsatkichli shaklda yozing (darslik, 1.1.12-misol).", r"Запишите $1+i$ и $-i$ в показательной форме (учебник, пример 1.1.12).", r"Write $1+i$ and $-i$ in exponential form (textbook, example 1.1.12)."),
        s=[r"$1+i$: $r=\sqrt2,\ \varphi=\dfrac{\pi}{4}$", r"$-i$: $r=1,\ \varphi=\dfrac{3\pi}{2}$"], a=r"$1+i=\sqrt2\,e^{i\pi/4};\quad -i=e^{i3\pi/2}$",
        chk=lambda: simplify(expand_complex(sqrt(2)*exp(I*pi/4)) - (1+I)) == 0 and simplify(exp(3*I*pi/2) + I) == 0),
   dict(sec='1.1.5', q=(r"$z_1=4e^{i\pi/3}$, $z_2=2e^{i\pi/6}$: $z_1z_2$ va $\dfrac{z_1}{z_2}$ ni toping.", r"$z_1=4e^{i\pi/3}$, $z_2=2e^{i\pi/6}$: найдите $z_1z_2$ и $\dfrac{z_1}{z_2}$.", r"$z_1=4e^{i\pi/3}$, $z_2=2e^{i\pi/6}$: find $z_1z_2$ and $\dfrac{z_1}{z_2}$."),
        s=[r"$z_1z_2=8e^{i(\pi/3+\pi/6)}=8e^{i\pi/2}=8i$", r"$\dfrac{z_1}{z_2}=2e^{i(\pi/3-\pi/6)}=2e^{i\pi/6}=\sqrt3+i$"], a=r"$8i;\ \sqrt3+i$",
        chk=lambda: simplify(expand_complex(4*exp(I*pi/3)*2*exp(I*pi/6)) - 8*I) == 0 and simplify(expand_complex(4*exp(I*pi/3)/(2*exp(I*pi/6))) - (sqrt(3)+I)) == 0),
   # 1.1.6
   dict(sec='1.1.6', q=(r"$5^{3+2i}$ ni hisoblang (darslik, 1.1.13-misol).", r"Вычислите $5^{3+2i}$ (учебник, пример 1.1.13).", r"Compute $5^{3+2i}$ (textbook, example 1.1.13)."),
        s=[r"$5^{3+2i}=5^3\cdot5^{2i}$", (r"(1.17) formula: $5^{2i}=\cos(2\ln5)+i\sin(2\ln5)$", r"Формула (1.17): $5^{2i}=\cos(2\ln5)+i\sin(2\ln5)$", r"Formula (1.17): $5^{2i}=\cos(2\ln5)+i\sin(2\ln5)$"), r"$2\ln5\approx3{,}219:\ \cos\approx-0{,}997,\ \sin\approx-0{,}077$"],
        a=r"$125\big(\cos(2\ln5)+i\sin(2\ln5)\big)\approx-124{,}63-9{,}65\,i$", chk=lambda: simplify((125*exp(2*I*log(5))).rewrite(cos) - 125*(cos(2*log(5)) + I*sin(2*log(5)))) == 0 and abs(N(Integer(5)**(3+2*I) - 125*exp(2*I*log(5)), 60)) < 1e-50 and abs(complex(N(Integer(5)**(3+2*I))) - (-124.63-9.65j)) < .01),
   dict(sec='1.1.6', q=r"$\cos i$", s=[r"$\cos x=\dfrac{e^{ix}+e^{-ix}}{2}$, $x=i$: $\cos i=\dfrac{e^{-1}+e^{1}}{2}=\mathrm{ch}\,1$"], a=r"$\mathrm{ch}\,1\approx1{,}543$",
        chk=lambda: simplify(cos(I) - (exp(-1)+E)/2) == 0 and abs(float(cosh(1)) - 1.543) < .001),
  ])

M('1.1', ("XVI asrda italyan matematiklari kub tenglamalarni yechayotganda manfiy sondan ildiz chiqarishga majbur bo'lishdi: Kardano (1545) ularni «xayoliy» deb atadi, Bombelli (1572) ular bilan hisoblash qoidalarini yozdi. Eyler 1777 yilda $i$ belgisini kiritdi, Vessel, Argan va Gauss esa ularni tekislikdagi nuqta sifatida tasvirladi.",
           "В XVI веке итальянские математики, решая кубические уравнения, были вынуждены извлекать корни из отрицательных чисел: Кардано (1545) назвал их «мнимыми», Бомбелли (1572) записал правила действий с ними. Эйлер в 1777 году ввёл обозначение $i$, а Вессель, Арган и Гаусс изобразили их точками на плоскости.",
           "In the 16th century Italian mathematicians solving cubic equations were forced to take square roots of negative numbers: Cardano (1545) called them 'imaginary' and Bombelli (1572) wrote the rules for computing with them. Euler introduced the symbol $i$ in 1777, and Wessel, Argand and Gauss drew them as points on a plane."),
  [("Algebra: har qanday $n$-darajali ko'phad tenglama kompleks sonlarda aniq $n$ ta ildizga ega (algebraning asosiy teoremasi)", "Алгебра: любое уравнение-многочлен степени $n$ имеет ровно $n$ комплексных корней (основная теорема алгебры)", "Algebra: every polynomial equation of degree $n$ has exactly $n$ complex roots (the fundamental theorem of algebra)"),
   ("Elektrotexnika: o'zgaruvchan tok zanjirlarida qarshilik kompleks son $Z=R+iX$ (impedans) sifatida hisoblanadi", "Электротехника: сопротивление в цепях переменного тока считают как комплексное число $Z=R+iX$ (импеданс)", "Electrical engineering: resistance in AC circuits is computed as a complex number $Z=R+iX$ (impedance)"),
   ("Fizika: tebranishlar va to'lqinlar, kvant mexanikasida to'lqin funksiyasi kompleks qiymatli", "Физика: колебания и волны; в квантовой механике волновая функция комплексная", "Physics: oscillations and waves; in quantum mechanics the wave function is complex-valued"),
   ("Signal, tovush va tasvirni qayta ishlash: Furye almashtirishi (FFT) signalni kompleks sonli chastotalarga ajratadi", "Обработка сигналов, звука и изображений: преобразование Фурье (FFT) раскладывает сигнал на комплексные частоты", "Signal, sound and image processing: the Fourier transform (FFT) splits a signal into complex frequencies"),
   ("Kompyuter grafikasi va robototexnika: $e^{i\\theta}$ ga ko'paytirish — tekislikda burish", "Компьютерная графика и робототехника: умножение на $e^{i\\theta}$ — поворот на плоскости", "Computer graphics and robotics: multiplying by $e^{i\\theta}$ is a rotation in the plane"),
   ("Aloqa va kiberxavfsizlik: Wi-Fi va 4G/5G ma'lumotni kompleks amplitudalar (QAM) bilan uzatadi; postkvant imzo algoritmi Falcon kompleks sonlarda FFT ishlatadi", "Связь и кибербезопасность: Wi-Fi и 4G/5G передают данные комплексными амплитудами (QAM); постквантовая подпись Falcon использует FFT над комплексными числами", "Communications and cybersecurity: Wi-Fi and 4G/5G send data as complex amplitudes (QAM); the post-quantum signature scheme Falcon uses an FFT over complex numbers")],
  [])
