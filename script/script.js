// Euklides

function gcd(a, b) {
      while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
      }
  return a;
    }

    function obliczNWD() {
      const a = parseInt(document.getElementById("a").value, 10);
      const b = parseInt(document.getElementById("b").value, 10);

      if (isNaN(a) || isNaN(b)) {
        document.getElementById("wynik").innerText = "Podaj poprawne liczby!";
        return;
      }

      const wynik = gcd(a, b);
      document.getElementById("wynik").innerText = `NWD(${a}, ${b}) = ${wynik}`;
    }


    //BISEKCJA
    
    
    function evaluateFormula(x, formula) {
      
      const jsFormula = formula.replace(/\^/g, "**");
      try {
        return Function("x", `return ${jsFormula};`)(x);
      } catch (e) {
        return NaN;
      }
    }

    function bisectionMethod(left, right, accuracy, formula) {
      if (evaluateFormula(left, formula) * evaluateFormula(right, formula) >= 0) {
        return NaN; 
      }

      let middle = (left + right) / 2;
      while (Math.abs(right - left) >= accuracy) {
        middle = (left + right) / 2;

        if (evaluateFormula(middle, formula) === 0) {
          return middle;
        } else if (evaluateFormula(left, formula) * evaluateFormula(middle, formula) < 0) {
          right = middle;
        } else {
          left = middle;
        }
      }
      return middle;
    }

    function obliczBisekcja() {
      const formula = document.getElementById("formula").value;
      const left = parseFloat(document.getElementById("left").value);
      const right = parseFloat(document.getElementById("right").value);
      const accuracy = parseFloat(document.getElementById("accuracy").value);

      if (isNaN(left) || isNaN(right) || isNaN(accuracy) || !formula) {
        document.getElementById("wynik").innerText = "Podaj poprawne dane!";
        return;
      }

      const root = bisectionMethod(left, right, accuracy, formula);

      if (isNaN(root)) {
        document.getElementById("wynik").innerText = 
          "Funkcja nie zmienia znaku w podanym przedziale.";
      } else {
        document.getElementById("wynik").innerText = 
          `Pierwiastek równania w przedziale [${left}, ${right}] to: ${root}`;
      }
    }

    // SITO ERASTOTENESA

    function eratosthenesSieve(n) {
      const isPrime = new Array(n + 1).fill(true);
      isPrime[0] = isPrime[1] = false;

      for (let i = 2; i * i <= n; i++) {
        if (isPrime[i]) {
          for (let j = i * i; j <= n; j += i) {
            isPrime[j] = false;
          }
        }
      }

      const primes = [];
      for (let i = 2; i <= n; i++) {
        if (isPrime[i]) primes.push(i);
      }
      return primes;
    }

    function obliczPrimes() {
      const n = parseInt(document.getElementById("n").value, 10);

      if (isNaN(n) || n < 2) {
        document.getElementById("wynik").innerText = "Podaj liczbę większą od 1!";
        return;
      }

      const primes = eratosthenesSieve(n);
      document.getElementById("wynik").innerText = 
        `Liczby pierwsze do ${n}: ${primes.join(", ")}`;
    }

    // MONTE-CARLO
    function parseMatrix(input) {
      const rows = input.split(";");
      return rows.map(row => row.split(",").map(Number));
    }

    
    function determinant(matrix) {
      const n = matrix.length;
      if (n === 1) return matrix[0][0];
      if (n === 2) return matrix[0][0]*matrix[1][1] - matrix[0][1]*matrix[1][0];

      let det = 0;
      for (let col = 0; col < n; col++) {
        const subMatrix = matrix.slice(1).map(row => row.filter((_, j) => j !== col));
        det += ((col % 2 === 0 ? 1 : -1) * matrix[0][col] * determinant(subMatrix));
      }
      return det;
    }

    
    function monteCarloDeterminant(matrix, trials) {
      const n = matrix.length;
      let sum = 0;
      for (let t = 0; t < trials; t++) {
        let prod = 1;
        for (let i = 0; i < n; i++) {
          const j = Math.floor(Math.random() * n); 
          prod *= matrix[i][j];
        }
        sum += prod * (Math.random() < 0.5 ? 1 : -1); 
      }
      return sum / trials;
    }

    function obliczMonteCarlo() {
      const input = document.getElementById("matrix").value;
      const trials = parseInt(document.getElementById("trials").value, 10);

      if (!input || isNaN(trials) || trials <= 0) {
        document.getElementById("wynik").innerText = "Podaj poprawne dane!";
        return;
      }

      const matrix = parseMatrix(input);
      const estimate = monteCarloDeterminant(matrix, trials);
      const exact = determinant(matrix);

      document.getElementById("wynik").innerText = 
        `Przybliżony wyznacznik (Monte Carlo): ${estimate}\nDokładny wyznacznik: ${exact}`;
    }
    