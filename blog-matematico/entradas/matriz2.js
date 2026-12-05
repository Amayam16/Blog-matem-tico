contenidoEntrada = `
<section>
    <h2>Matrices II</h2>
    <p>El determinante es un número que se calcula a partir de los elementos de una matriz cuadrada. Se escribe det(A) o con barras verticales, |A|. Sirve, entre otras cosas, para saber si una matriz tiene inversa: si det(A) ≠ 0, la matriz es invertible; si det(A) = 0, no lo es.</p>

    <h2>Determinante de una matriz 2 × 2</h2>
    <p>Se multiplican los elementos de la diagonal principal y se le resta el producto de la otra diagonal.</p>
    <pre><code>| a  b |
| c  d |  =  ad - bc</code></pre>
    <p>Ejemplo 1: | 3  5 ; 2  4 |</p>
    <p>det = 3·4 - 5·2 = 12 - 10 = 2</p>
    <p>Ejemplo 2: | -1  2 ; 3  -4 |</p>
    <p>det = (-1)(-4) - (2)(3) = 4 - 6 = -2</p>
    <p>Error común: perder el signo cuando hay números negativos. Escribe los productos entre paréntesis antes de restar.</p>

    <h2>Determinante de una matriz 3 × 3: regla de Sarrus</h2>
    <p>La regla de Sarrus es un atajo visual que solo funciona con matrices 3 × 3.</p>
    <p>Procedimiento:</p>
    <p>1. Copia las dos primeras columnas a la derecha de la matriz.</p>
    <p>2. Multiplica los tres elementos de cada diagonal que baja de izquierda a derecha y suma los tres productos.</p>
    <p>3. Multiplica los tres elementos de cada diagonal que sube (de izquierda a derecha) y suma los tres productos.</p>
    <p>4. Resta: determinante = (suma de las diagonales que bajan) - (suma de las diagonales que suben).</p>
    <p>Ejemplo: A = | 2  1  3 ; 0  -1  4 ; 1  2  5 |</p>
    <pre><code>| 2   1   3 | 2   1
| 0  -1   4 | 0  -1
| 1   2   5 | 1   2</code></pre>
    <p>Diagonales que bajan: 2·(-1)·5 = -10, 1·4·1 = 4, 3·0·2 = 0. Suma: -10 + 4 + 0 = -6</p>
    <p>Diagonales que suben: 3·(-1)·1 = -3, 2·4·2 = 16, 1·0·5 = 0. Suma: -3 + 16 + 0 = 13</p>
    <p>Resultado: det(A) = -6 - 13 = -19</p>
    <p>Sarrus no sirve para matrices de 4 × 4 o más. Para esas se usan cofactores.</p>

    <h2>Menores y cofactores</h2>
    <p>El menor M<sub>ij</sub> de un elemento es el determinante de la matriz que queda al quitar la fila i y la columna j.</p>
    <p>El cofactor C<sub>ij</sub> es el menor con un signo: C<sub>ij</sub> = (-1)<sup>i+j</sup> · M<sub>ij</sub></p>
    <p>El signo sigue un patrón de tablero de ajedrez, que empieza con + arriba a la izquierda:</p>
    <pre><code>| +  -  +  - |
| -  +  -  + |
| +  -  +  - |
| -  +  -  + |</code></pre>

    <h2>Determinante por cofactores (matriz n × n)</h2>
    <p>El determinante es la suma de cada elemento de una fila (o de una columna) multiplicado por su cofactor. Funciona con cualquier tamaño, y da el mismo resultado sin importar la fila o la columna que elijas.</p>
    <p>Procedimiento:</p>
    <p>1. Elige la fila o la columna con más ceros: cada cero elimina un cofactor que ya no hay que calcular.</p>
    <p>2. Para cada elemento no nulo, calcula su cofactor (menor con su signo).</p>
    <p>3. Multiplica cada elemento por su cofactor y suma.</p>
    <p>4. Si los menores son de 3 × 3 o más, repite el proceso con ellos.</p>
    <p>Ejemplo: calcula el determinante de</p>
    <pre><code>A = | 1  0  2  0 |
    | 3  1  0  2 |
    | 0  4  1  0 |
    | 2  0  3  1 |</code></pre>
    <p>La fila 1 tiene dos ceros, así que se expande por ahí: det(A) = 1·C<sub>11</sub> + 0·C<sub>12</sub> + 2·C<sub>13</sub> + 0·C<sub>14</sub> = C<sub>11</sub> + 2·C<sub>13</sub></p>
    <p>Cofactor C<sub>11</sub>: signo +, y el menor se forma quitando la fila 1 y la columna 1.</p>
    <pre><code>M<sub>11</sub> = | 1  0  2 |
       | 4  1  0 |
       | 0  3  1 |</code></pre>
    <p>Por Sarrus: bajan 1·1·1 + 0·0·0 + 2·4·3 = 25; suben 2·1·0 + 1·0·3 + 0·4·1 = 0. M<sub>11</sub> = 25 y C<sub>11</sub> = +25</p>
    <p>Cofactor C<sub>13</sub>: signo + (1 + 3 es par), y el menor se forma quitando la fila 1 y la columna 3.</p>
    <pre><code>M<sub>13</sub> = | 3  1  2 |
       | 0  4  0 |
       | 2  0  1 |</code></pre>
    <p>Por Sarrus: bajan 3·4·1 + 1·0·2 + 2·0·0 = 12; suben 2·4·2 + 3·0·0 + 1·0·1 = 16. M<sub>13</sub> = 12 - 16 = -4 y C<sub>13</sub> = -4</p>
    <p>Resultado: det(A) = 25 + 2(-4) = 17</p>
    <p>Comprobación: expande ahora por la columna 4, que también tiene dos ceros. det(A) = 2·C<sub>24</sub> + 1·C<sub>44</sub>. Con los menores M<sub>24</sub> = -4 y M<sub>44</sub> = 25 y signos + en ambos (2 + 4 y 4 + 4 son pares): det(A) = 2(-4) + 25 = 17 ✓</p>
    <p>Error común: olvidar el signo del cofactor. El menor se calcula igual, pero el signo (-1)<sup>i+j</sup> puede cambiarlo todo.</p>

    <h2>Propiedades útiles</h2>
    <p>det(A<sup>T</sup>) = det(A)</p>
    <p>Si una fila o una columna es toda de ceros, el determinante es 0.</p>
    <p>Si intercambias dos filas, el determinante cambia de signo.</p>
    <p>Si una matriz es triangular (o diagonal), su determinante es el producto de la diagonal. Por ejemplo, | 2  5  1 ; 0  3  4 ; 0  0  -2 | tiene determinante 2·3·(-2) = -12.</p>
    <p>det(A·B) = det(A)·det(B)</p>
    
    <h2>Resumen</h2>
    <p>2 × 2: ad - bc.</p>
    <p>3 × 3: Sarrus, diagonales que bajan menos diagonales que suben.</p>
    <p>n × n: cofactores, expandiendo por la fila o columna con más ceros.</p>
    <p>Cofactor: menor multiplicado por (-1)<sup>i+j</sup>.</p>
    <p>Si det(A) = 0, la matriz no tiene inversa.</p>
    <p>Comprueba expandiendo por otra fila o columna: debe salir lo mismo.</p>
</section>`;