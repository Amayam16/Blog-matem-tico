contenidoEntrada = `
<section>
    <h2>Matrices III</h2>
    <p>Un sistema de ecuaciones lineales es un conjunto de ecuaciones de primer grado con las mismas incógnitas. Resolverlo es encontrar los valores que hacen verdaderas todas las ecuaciones a la vez.</p>
    <p>Un sistema se puede escribir como una sola ecuación matricial, AX = B, donde A es la matriz de coeficientes, X es la columna de incógnitas y B es la columna de términos independientes.</p>
    <pre><code>x +  y + z = 6          | 1   1   1 |   | x |   | 6 |
2x - y + z = 3     →    | 2  -1   1 | · | y | = | 3 |
x + 2y - z = 2          | 1   2  -1 |   | z |   | 2 |</code></pre>

    <h2>Matriz expandida (o aumentada)</h2>
    <p>Es la matriz de coeficientes con la columna de términos independientes pegada a la derecha, separada por una línea. Tiene toda la información del sistema sin escribir las incógnitas.</p>
    <pre><code>| 1   1   1 | 6 |
| 2  -1   1 | 3 |
| 1   2  -1 | 2 |</code></pre>
    <p>Para resolver el sistema se hacen operaciones elementales entre filas. Ninguna de ellas cambia la solución:</p>
    <p>Intercambiar dos filas.</p>
    <p>Multiplicar una fila por un número distinto de cero.</p>
    <p>Sumar a una fila un múltiplo de otra fila.</p>

    <h2>Método de Gauss</h2>
    <p>Consiste en hacer ceros debajo de la diagonal hasta que la matriz quede escalonada (triangular), y después despejar las incógnitas de abajo hacia arriba.</p>
    <p>Procedimiento:</p>
    <p>1. Usa la primera fila para hacer ceros debajo del primer elemento de la diagonal.</p>
    <p>2. Usa la segunda fila para hacer ceros debajo del segundo elemento, y así sucesivamente.</p>
    <p>3. Cuando la matriz sea triangular, la última fila da una incógnita directa.</p>
    <p>4. Sustituye hacia arriba para encontrar las demás (sustitución regresiva).</p>
    <p>Ejemplo: resuelve el sistema de arriba.</p>
    <p>Hacer ceros en la columna 1: R<sub>2</sub> → R<sub>2</sub> - 2R<sub>1</sub> y R<sub>3</sub> → R<sub>3</sub> - R<sub>1</sub></p>
    <pre><code>| 1   1   1 |  6 |
| 0  -3  -1 | -9 |
| 0   1  -2 | -4 |</code></pre>
    <p>Hacer cero en la columna 2: R<sub>3</sub> → 3R<sub>3</sub> + R<sub>2</sub></p>
    <pre><code>| 1   1   1 |   6 |
| 0  -3  -1 |  -9 |
| 0   0  -7 | -21 |</code></pre>
    <p>Sustitución regresiva:</p>
    <p>Fila 3: -7z = -21, entonces z = 3</p>
    <p>Fila 2: -3y - z = -9, entonces -3y - 3 = -9, -3y = -6, y = 2</p>
    <p>Fila 1: x + y + z = 6, entonces x + 2 + 3 = 6, x = 1</p>
    <p>Resultado: x = 1, y = 2, z = 3</p>
    <p>Comprobación en las tres ecuaciones originales: 1 + 2 + 3 = 6 ✓, 2(1) - 2 + 3 = 3 ✓, 1 + 2(2) - 3 = 2 ✓</p>

    <h2>Método de Gauss-Jordan</h2>
    <p>Es la misma idea, pero se sigue hasta que el lado izquierdo quede como la matriz identidad. Así la solución se lee directo en la última columna, sin sustituir.</p>
    <p>Procedimiento:</p>
    <p>1. Haz el método de Gauss hasta tener la matriz triangular.</p>
    <p>2. Haz ceros también arriba de la diagonal, empezando por la última columna.</p>
    <p>3. Divide cada fila entre su elemento de la diagonal para que quede un 1.</p>
    <p>Ejemplo: se parte de la matriz triangular que ya se obtuvo.</p>
    <pre><code>| 1   1   1 |   6 |
| 0  -3  -1 |  -9 |
| 0   0  -7 | -21 |</code></pre>
    <p>R<sub>3</sub> → R<sub>3</sub> / (-7)</p>
    <pre><code>| 1   1   1 |  6 |
| 0  -3  -1 | -9 |
| 0   0   1 |  3 |</code></pre>
    <p>Ceros arriba del último 1: R<sub>2</sub> → R<sub>2</sub> + R<sub>3</sub> y R<sub>1</sub> → R<sub>1</sub> - R<sub>3</sub></p>
    <pre><code>| 1   1   0 |  3 |
| 0  -3   0 | -6 |
| 0   0   1 |  3 |</code></pre>
    <p>R<sub>2</sub> → R<sub>2</sub> / (-3)</p>
    <pre><code>| 1   1   0 | 3 |
| 0   1   0 | 2 |
| 0   0   1 | 3 |</code></pre>
    <p>Cero arriba del segundo 1: R<sub>1</sub> → R<sub>1</sub> - R<sub>2</sub></p>
    <pre><code>| 1   0   0 | 1 |
| 0   1   0 | 2 |
| 0   0   1 | 3 |</code></pre>
    <p>Resultado: x = 1, y = 2, z = 3, el mismo que con Gauss.</p>

    <h2>Cuando no hay una solución única</h2>
    <p>No todos los sistemas tienen una sola solución. Se nota al escalonar la matriz.</p>
    <p>Sin solución: aparece una fila con ceros a la izquierda y un número distinto de cero a la derecha. Ejemplo: x + y = 2 y 2x + 2y = 5.</p>
    <pre><code>| 1  1 | 2 |   R<sub>2</sub> → R<sub>2</sub> - 2R<sub>1</sub>   | 1  1 | 2 |
| 2  2 | 5 |        →          | 0  0 | 1 |</code></pre>
    <p>La última fila dice 0 = 1, que es imposible. El sistema no tiene solución.</p>
    <p>Infinitas soluciones: aparece una fila completa de ceros. Ejemplo: x + y = 2 y 2x + 2y = 4.</p>
    <pre><code>| 1  1 | 2 |   R<sub>2</sub> → R<sub>2</sub> - 2R<sub>1</sub>   | 1  1 | 2 |
| 2  2 | 4 |        →          | 0  0 | 0 |</code></pre>
    <p>La última fila dice 0 = 0, que siempre es cierto, así que queda una variable libre. Si y = t, entonces x = 2 - t, para cualquier valor de t.</p>

    <h2>Resumen</h2>
    <p>Sistema: se escribe como AX = B.</p>
    <p>Matriz expandida: coeficientes y términos independientes juntos.</p>
    <p>Gauss: hacer ceros debajo de la diagonal y sustituir hacia arriba.</p>
    <p>Gauss-Jordan: llegar a la identidad y leer la solución directo.</p>
    <p>Fila 0 = número distinto de cero: no hay solución. Fila de ceros: hay infinitas soluciones.</p>
    <p>Siempre comprueba sustituyendo en las ecuaciones originales, y en los problemas, contra el enunciado.</p>
</section>`;