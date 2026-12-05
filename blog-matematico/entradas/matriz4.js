contenidoEntrada = `
<section>
    <h2>Matrices IV</h2>
    <p>En esta entrada se junta lo anterior: se calcula la inversa de matrices de cualquier tamaño, se resuelven sistemas con determinantes (regla de Cramer), se repasan las ecuaciones cuadráticas, que aparecen al trabajar con matrices, y se resuelven ecuaciones donde la incógnita es una matriz.</p>

    <h2>Matriz inversa (n × n) por Gauss-Jordan</h2>
    <p>La fórmula directa solo sirve para 2 × 2. Para cualquier tamaño se usa Gauss-Jordan sobre la matriz A pegada a la identidad: [A | I]. Cuando el lado izquierdo se convierte en I, el lado derecho se convierte en A<sup>-1</sup>.</p>
    <p>Procedimiento:</p>
    <p>1. Escribe [A | I].</p>
    <p>2. Haz operaciones entre filas hasta que A se convierta en I.</p>
    <p>3. Lo que quedó a la derecha es A<sup>-1</sup>.</p>
    <p>4. Si en algún momento una fila del lado izquierdo se llena de ceros, A no tiene inversa.</p>
    <p>Ejemplo: A = | 1  2  3 ; 0  1  4 ; 5  6  0 |</p>
    <pre><code>| 1  2  3 | 1  0  0 |
| 0  1  4 | 0  1  0 |
| 5  6  0 | 0  0  1 |</code></pre>
    <p>R<sub>3</sub> → R<sub>3</sub> - 5R<sub>1</sub></p>
    <pre><code>| 1   2    3 |  1  0  0 |
| 0   1    4 |  0  1  0 |
| 0  -4  -15 | -5  0  1 |</code></pre>
    <p>R<sub>3</sub> → R<sub>3</sub> + 4R<sub>2</sub></p>
    <pre><code>| 1  2  3 |  1  0  0 |
| 0  1  4 |  0  1  0 |
| 0  0  1 | -5  4  1 |</code></pre>
    <p>R<sub>2</sub> → R<sub>2</sub> - 4R<sub>3</sub> y R<sub>1</sub> → R<sub>1</sub> - 3R<sub>3</sub></p>
    <pre><code>| 1  2  0 |  16  -12  -3 |
| 0  1  0 |  20  -15  -4 |
| 0  0  1 |  -5    4   1 |</code></pre>
    <p>R<sub>1</sub> → R<sub>1</sub> - 2R<sub>2</sub></p>
    <pre><code>| 1  0  0 | -24   18   5 |
| 0  1  0 |  20  -15  -4 |
| 0  0  1 |  -5    4   1 |</code></pre>
    <p>Resultado: A<sup>-1</sup> = | -24  18  5 ; 20  -15  -4 ; -5  4  1 |</p>
    <p>Comprobación: la primera fila de A por cada columna de A<sup>-1</sup> da 1(-24) + 2(20) + 3(-5) = 1, 1(18) + 2(-15) + 3(4) = 0 y 1(5) + 2(-4) + 3(1) = 0. Coincide con la primera fila de la identidad ✓</p>

    <h2>Regla de Cramer</h2>
    <p>Resuelve un sistema de n ecuaciones con n incógnitas usando determinantes, siempre que det(A) ≠ 0. Cada incógnita es un cociente de dos determinantes:</p>
    <pre><code>x<sub>i</sub> = det(A<sub>i</sub>) / det(A)</code></pre>
    <p>donde A<sub>i</sub> es la matriz A con su columna i reemplazada por la columna de términos independientes B.</p>
    <p>Procedimiento:</p>
    <p>1. Calcula det(A). Si es cero, la regla no aplica.</p>
    <p>2. Para cada incógnita, sustituye su columna por B y calcula ese determinante.</p>
    <p>3. Divide cada uno entre det(A).</p>
    <p>Ejemplo con dos incógnitas: 3x + 2y = 12 y x + y = 5</p>
    <p>det(A) = 3·1 - 2·1 = 1</p>
    <p>Para x, la columna de x se reemplaza por (12, 5): det(A<sub>1</sub>) = 12·1 - 2·5 = 2, entonces x = 2/1 = 2</p>
    <p>Para y, la columna de y se reemplaza por (12, 5): det(A<sub>2</sub>) = 3·5 - 12·1 = 3, entonces y = 3/1 = 3</p>
    <p>Comprobación: 3(2) + 2(3) = 12 ✓ y 2 + 3 = 5 ✓</p>
    <p>Ejemplo con tres incógnitas: x + y + z = 6, 2x - y + z = 3, x + 2y - z = 2</p>
    <p>det(A) por Sarrus: bajan 1·(-1)·(-1) + 1·1·1 + 1·2·2 = 6; suben 1·(-1)·1 + 1·1·2 + 1·2·(-1) = -1. det(A) = 6 - (-1) = 7</p>
    <pre><code>A<sub>1</sub> = | 6   1   1 |    A<sub>2</sub> = | 1   6   1 |    A<sub>3</sub> = | 1   1   6 |
     | 3  -1   1 |         | 2   3   1 |         | 2  -1   3 |
     | 2   2  -1 |         | 1   2  -1 |         | 1   2   2 |

det(A<sub>1</sub>) = 7        det(A<sub>2</sub>) = 14       det(A<sub>3</sub>) = 21</code></pre>
    <p>Resultado: x = 7/7 = 1, y = 14/7 = 2, z = 21/7 = 3</p>
    <p>La regla de Cramer es cómoda para sistemas pequeños, pero con muchas incógnitas hay que calcular demasiados determinantes y Gauss es mucho más rápido.</p>

    <h2>Ecuaciones cuadráticas</h2>
    <p>Una ecuación cuadrática tiene la forma ax<sup>2</sup> + bx + c = 0, con a ≠ 0. Se estudia aquí porque aparece cuando se buscan los valores propios de una matriz: al calcular det(A - λI) de una matriz 2 × 2 sale una ecuación de segundo grado en λ.</p>
    <p>La fórmula general da las soluciones de cualquier ecuación cuadrática:</p>
    <pre><code>x = (-b ± √(b<sup>2</sup> - 4ac)) / 2a</code></pre>
    <p>La expresión b<sup>2</sup> - 4ac se llama discriminante y dice cuántas soluciones reales hay: positivo, dos soluciones; cero, una solución repetida; negativo, ninguna solución real.</p>
    <p>Procedimiento:</p>
    <p>1. Pasa todo a un lado para que quede igual a cero.</p>
    <p>2. Identifica a, b y c con sus signos.</p>
    <p>3. Calcula el discriminante.</p>
    <p>4. Sustituye en la fórmula y saca las dos soluciones (una con +, otra con -).</p>
    <p>Ejemplo 1: x<sup>2</sup> - 5x + 6 = 0</p>
    <p>a = 1, b = -5, c = 6. Discriminante: 25 - 24 = 1</p>
    <p>x = (5 ± 1) / 2, entonces x = 3 o x = 2</p>
    <p>Comprobación: 9 - 15 + 6 = 0 ✓ y 4 - 10 + 6 = 0 ✓</p>
    <p>Ejemplo 2: 2x<sup>2</sup> + 3x - 2 = 0</p>
    <p>a = 2, b = 3, c = -2. Discriminante: 9 + 16 = 25</p>
    <p>x = (-3 ± 5) / 4, entonces x = 1/2 o x = -2</p>
    <p>Ejemplo 3: x<sup>2</sup> + 2x + 5 = 0</p>
    <p>Discriminante: 4 - 20 = -16. Es negativo, así que no tiene soluciones reales.</p>
    <p>Error común: olvidar que el denominador es 2a y dividir solo la raíz, o escribir -b con el signo equivocado cuando b ya es negativo.</p>
    <p>Aplicación a matrices: para A = | 2  1 ; 1  2 | se busca λ tal que det(A - λI) = 0.</p>
    <p>(2 - λ)(2 - λ) - 1·1 = λ<sup>2</sup> - 4λ + 3 = 0</p>
    <p>Discriminante: 16 - 12 = 4, entonces λ = (4 ± 2) / 2, es decir, λ = 3 o λ = 1.</p>

    <h2>Ecuaciones matriciales</h2>
    <p>Son ecuaciones donde la incógnita es una matriz X. Se resuelven como las ecuaciones normales, pero no existe la división entre matrices: en su lugar se multiplica por la inversa. Y como el producto no es conmutativo, hay que multiplicar por el mismo lado en ambos miembros.</p>
    <p>Si A es invertible:</p>
    <p>AX = B → multiplica por A<sup>-1</sup> a la izquierda: X = A<sup>-1</sup>B</p>
    <p>XA = B → multiplica por A<sup>-1</sup> a la derecha: X = BA<sup>-1</sup></p>
    <p>AX + C = D → pasa C restando y multiplica por la izquierda: X = A<sup>-1</sup>(D - C)</p>
    <p>Ejemplo: resuelve AX = B y XA = B, con A = | 2  1 ; 1  1 | y B = | 3  4 ; 2  1 |</p>
    <p>Inversa de A: det(A) = 2·1 - 1·1 = 1, entonces A<sup>-1</sup> = | 1  -1 ; -1  2 |</p>
    <p>Para AX = B:</p>
    <pre><code>X = A<sup>-1</sup>B = | 1  -1 | · | 3  4 |  =  |  1   3 |
           | -1  2 |   | 2  1 |     |  1  -2 |</code></pre>
    <p>Comprobación: A·X = | 2(1) + 1(1)   2(3) + 1(-2) ; 1(1) + 1(1)   1(3) + 1(-2) | = | 3  4 ; 2  1 | = B ✓</p>
    <p>Para XA = B:</p>
    <pre><code>X = BA<sup>-1</sup> = | 3  4 | · |  1  -1 |  =  | -1  5 |
           | 2  1 |   | -1   2 |     |  1  0 |</code></pre>
    <p>Comprobación: X·A = | -1(2) + 5(1)   -1(1) + 5(1) ; 1(2) + 0   1(1) + 0 | = | 3  4 ; 2  1 | = B ✓</p>
    <p>Con las mismas A y B, las dos ecuaciones dan resultados distintos. Por eso importa de qué lado se multiplica.</p>
    <p>Error común: escribir X = BA<sup>-1</sup> cuando la ecuación es AX = B. La inversa debe ir del mismo lado en que A estaba multiplicando a X.</p>

    <h2>Resumen</h2>
    <p>Inversa n × n: [A | I] → [I | A<sup>-1</sup>] con Gauss-Jordan. Si sale una fila de ceros, no existe.</p>
    <p>Cramer: x<sub>i</sub> = det(A<sub>i</sub>) / det(A), reemplazando la columna i por B. Solo si det(A) ≠ 0.</p>
    <p>Cuadráticas: fórmula general, y el discriminante dice cuántas soluciones reales hay.</p>
    <p>Ecuaciones matriciales: AX = B se resuelve con X = A<sup>-1</sup>B y XA = B con X = BA<sup>-1</sup>. La inversa va del mismo lado que A.</p>
    <p>Siempre comprueba sustituyendo en la ecuación original.</p>
</section>`;