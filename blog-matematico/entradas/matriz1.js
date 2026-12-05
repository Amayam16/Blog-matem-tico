contenidoEntrada = `
<section>
    <h2>Matrices I</h2>
    <p>Una matriz es un arreglo rectangular de números ordenados en filas y columnas. Cada número se llama elemento. Una matriz con m filas y n columnas es de orden m × n (primero filas, después columnas). El elemento de la fila i y la columna j se escribe a<sub>ij</sub>.</p>
    <pre><code>A = | 2  -1   3 |
    | 0   4   5 |

Orden: 2 × 3
a<sub>12</sub> = -1    a<sub>23</sub> = 5</code></pre>

    <h2>Tipos de matrices</h2>
    <p>Matriz cuadrada: tiene el mismo número de filas y de columnas (n × n). Casi todo lo que sigue (determinante, inversa) solo existe para matrices cuadradas.</p>
    <p>Matriz fila: tiene una sola fila. Ejemplo: [3  -2  7]</p>
    <p>Matriz columna: tiene una sola columna.</p>
    <p>Matriz nula: todos sus elementos son cero. Se escribe 0.</p>
    <p>Matriz diagonal: es cuadrada y todo lo que está fuera de la diagonal principal vale cero.</p>
    <p>Matriz identidad: es diagonal y tiene unos en la diagonal. Se escribe I. Hace el papel del 1: A·I = I·A = A.</p>
    <p>Matriz triangular: es cuadrada y tiene ceros arriba de la diagonal (triangular inferior) o abajo de la diagonal (triangular superior).</p>
    <p>Matriz simétrica: es cuadrada y cumple a<sub>ij</sub> = a<sub>ji</sub>, es decir, es igual a su transpuesta.</p>
    <pre><code>Diagonal        Identidad       Triangular superior   Simétrica
| 3  0  0 |     | 1  0  0 |     | 2  5  1 |           | 1  4  -2 |
| 0 -2  0 |     | 0  1  0 |     | 0  3  4 |           | 4  0   7 |
| 0  0  5 |     | 0  0  1 |     | 0  0 -2 |           | -2 7   3 |</code></pre>

    <h2>Suma y resta</h2>
    <p>Solo se pueden sumar o restar matrices del mismo orden. Se opera elemento con elemento, los que están en la misma posición.</p>
    <p>Sean A = | 1  2 ; 3  4 | y B = | 5  0 ; -2  3 |</p>
    <pre><code>A + B = | 1+5   2+0 |  =  | 6  2 |
        | 3-2   4+3 |     | 1  7 |

A - B = | 1-5   2-0 |  =  | -4  2 |
        | 3+2   4-3 |     |  5  1 |</code></pre>
    <p>La suma es conmutativa (A + B = B + A) y asociativa.</p>

    <h2>Multiplicación por un escalar</h2>
    <p>Un escalar es un número solo, no una matriz. Para multiplicarlo por una matriz, multiplicas cada elemento por ese número.</p>
    <pre><code>3A = | 3·1  3·2 |  =  |  3   6 |
     | 3·3  3·4 |     |  9  12 |

-2B = | -2·5   -2·0 |  =  | -10   0 |
      | -2·(-2) -2·3 |     |   4  -6 |</code></pre>

    <h2>Multiplicación de matrices</h2>
    <p>Para multiplicar A · B, el número de columnas de A debe ser igual al número de filas de B. Si A es m × n y B es n × p, el resultado es de orden m × p.</p>
    <p>Procedimiento:</p>
    <p>1. Verifica que se puedan multiplicar: columnas de A = filas de B.</p>
    <p>2. Para el elemento de la fila i y la columna j del resultado, toma la fila i de A y la columna j de B.</p>
    <p>3. Multiplica los elementos en pares y suma los productos.</p>
    <p>Ejemplo: A = | 1  2 ; 3  4 | y B = | 5  0 ; -2  3 |</p>
    <pre><code>A·B = | 1·5 + 2·(-2)    1·0 + 2·3 |  =  | 1   6 |
      | 3·5 + 4·(-2)    3·0 + 4·3 |     | 7  12 |</code></pre>
    <p>Ahora al revés:</p>
    <pre><code>B·A = | 5·1 + 0·3       5·2 + 0·4 |  =  | 5  10 |
      | -2·1 + 3·3     -2·2 + 3·4 |     | 7   8 |</code></pre>
    <p>Aunque se pueden hacer las dos multiplicaciones, A·B ≠ B·A. La multiplicación de matrices no es conmutativa, así que el orden importa.</p>
    <p>Ejemplo con matrices que no son cuadradas: C es 2 × 3 y D es 3 × 2, así que C·D es 2 × 2.</p>
    <pre><code>C = | 1   0   2 |      D = | 2   1 |
    | -1  3   1 |          | 0   4 |
                           | 5  -1 |

C·D = | 1·2 + 0·0 + 2·5      1·1 + 0·4 + 2·(-1) |  =  | 12  -1 |
      | -1·2 + 3·0 + 1·5     -1·1 + 3·4 + 1·(-1)|     |  3  10 |</code></pre>

    <h2>Transpuesta</h2>
    <p>La transpuesta de A, que se escribe A<sup>T</sup>, se obtiene convirtiendo las filas en columnas. Si A es m × n, entonces A<sup>T</sup> es n × m.</p>
    <pre><code>A = | 2  -1   3 |      A<sup>T</sup> = |  2   0 |
    | 0   4   5 |           | -1   4 |
                            |  3   5 |</code></pre>
    <p>Propiedades:</p>
    <p>(A<sup>T</sup>)<sup>T</sup> = A</p>
    <p>(A + B)<sup>T</sup> = A<sup>T</sup> + B<sup>T</sup></p>
    <p>(A·B)<sup>T</sup> = B<sup>T</sup>·A<sup>T</sup> (el orden se invierte)</p>
    <p>Comprobación con las matrices de arriba: (A·B)<sup>T</sup> = | 1  7 ; 6  12 |. Por otro lado, B<sup>T</sup>·A<sup>T</sup> = | 5  -2 ; 0  3 | · | 1  3 ; 2  4 | = | 5-4  15-8 ; 0+6  0+12 | = | 1  7 ; 6  12 | ✓</p>

    <h2>Inversa de una matriz 2 × 2</h2>
    <p>La inversa de A, que se escribe A<sup>-1</sup>, es la matriz que cumple A·A<sup>-1</sup> = A<sup>-1</sup>·A = I. Es como el recíproco de un número: 5 · (1/5) = 1.</p>
    <p>Para una matriz 2 × 2 hay una fórmula directa. Si A = | a  b ; c  d | y su determinante ad - bc es distinto de cero:</p>
    <pre><code>A<sup>-1</sup> = 1 / (ad - bc) · |  d  -b |
                         | -c   a |</code></pre>
    <p>En palabras: intercambia a y d, cambia el signo de b y de c, y divide todo entre el determinante.</p>
    <p>Ejemplo: A = | 4  7 ; 2  6 |</p>
    <p>Determinante: 4·6 - 7·2 = 24 - 14 = 10</p>
    <p>Aplica la fórmula: A<sup>-1</sup> = (1/10) · | 6  -7 ; -2  4 |</p>
    <p>Resultado: A<sup>-1</sup> = | 0.6  -0.7 ; -0.2  0.4 |</p>
    <p>Comprobación: A·A<sup>-1</sup> = | 4(0.6) + 7(-0.2)   4(-0.7) + 7(0.4) ; 2(0.6) + 6(-0.2)   2(-0.7) + 6(0.4) | = | 1  0 ; 0  1 | ✓</p>
    <p>Si el determinante es cero, la matriz no tiene inversa. Por ejemplo, | 2  4 ; 1  2 | tiene determinante 2·2 - 4·1 = 0, así que no se puede invertir.</p>
    <p>Error común: cambiar el signo de a y d en lugar de el de b y c. Los que cambian de lugar son a y d, y los que cambian de signo son b y c.</p>
    <h2>Resumen</h2>
    <p>Orden: filas × columnas.</p>
    <p>Suma y resta: solo del mismo orden, elemento con elemento.</p>
    <p>Escalar: multiplica cada elemento.</p>
    <p>Producto: columnas de A = filas de B, fila por columna, y el orden importa.</p>
    <p>Transpuesta: las filas pasan a ser columnas, y (AB)<sup>T</sup> = B<sup>T</sup>A<sup>T</sup>.</p>
    <p>Inversa 2 × 2: intercambia a y d, cambia el signo de b y c, divide entre ad - bc. Si ad - bc = 0, no existe.</p>
    <p>Siempre comprueba multiplicando A por su inversa.</p>
</section>`;