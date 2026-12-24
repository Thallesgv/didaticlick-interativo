const EL={"H": {"c": "#E8EDF5", "r": 0.36, "n": "hidrogênio", "v": 1, "x": 2.2, "z": 1, "k": [1]}, "He": {"c": "#CFEFF5", "r": 0.36, "n": "hélio", "v": 2, "x": null, "z": 2, "k": [2]}, "Li": {"c": "#B98AE0", "r": 0.6, "n": "lítio", "v": 1, "x": 1.0, "z": 3, "k": [2, 1]}, "Be": {"c": "#9ACB4B", "r": 0.5, "n": "berílio", "v": 2, "x": 1.6, "z": 4, "k": [2, 2]}, "B": {"c": "#D98556", "r": 0.48, "n": "boro", "v": 3, "x": 2.0, "z": 5, "k": [2, 3]}, "C": {"c": "#4B5563", "r": 0.5, "n": "carbono", "v": 4, "x": 2.6, "z": 6, "k": [2, 4]}, "N": {"c": "#3B6CF0", "r": 0.48, "n": "nitrogênio", "v": 5, "x": 3.0, "z": 7, "k": [2, 5]}, "O": {"c": "#E5342B", "r": 0.47, "n": "oxigênio", "v": 6, "x": 3.4, "z": 8, "k": [2, 6]}, "F": {"c": "#5CC85A", "r": 0.44, "n": "flúor", "v": 7, "x": 4.0, "z": 9, "k": [2, 7]}, "Ne": {"c": "#A9E3EE", "r": 0.5, "n": "neônio", "v": 8, "x": null, "z": 10, "k": [2, 8]}, "Na": {"c": "#8E5BD0", "r": 0.52, "n": "sódio", "v": 1, "x": 0.9, "z": 11, "k": [2, 8, 1]}, "Mg": {"c": "#5FA83A", "r": 0.5, "n": "magnésio", "v": 2, "x": 1.3, "z": 12, "k": [2, 8, 2]}, "Al": {"c": "#A7B0BD", "r": 0.55, "n": "alumínio", "v": 3, "x": 1.6, "z": 13, "k": [2, 8, 3]}, "Si": {"c": "#D9A766", "r": 0.56, "n": "silício", "v": 4, "x": 1.9, "z": 14, "k": [2, 8, 4]}, "P": {"c": "#F28A1E", "r": 0.54, "n": "fósforo", "v": 5, "x": 2.2, "z": 15, "k": [2, 8, 5]}, "S": {"c": "#EBC417", "r": 0.54, "n": "enxofre", "v": 6, "x": 2.6, "z": 16, "k": [2, 8, 6]}, "Cl": {"c": "#2FA84F", "r": 0.56, "n": "cloro", "v": 7, "x": 3.2, "z": 17, "k": [2, 8, 7]}, "Ar": {"c": "#7FCFE0", "r": 0.55, "n": "argônio", "v": 8, "x": null, "z": 18, "k": [2, 8, 8]}, "K": {"c": "#7A3FC0", "r": 0.6, "n": "potássio", "v": 1, "x": 0.8, "z": 19, "k": [2, 8, 8, 1]}, "Ca": {"c": "#4E9A2E", "r": 0.58, "n": "cálcio", "v": 2, "x": 1.0, "z": 20, "k": [2, 8, 8, 2]}, "Fe": {"c": "#C0713A", "r": 0.55, "n": "ferro", "v": null, "x": 1.8, "z": 26, "k": null}, "Cu": {"c": "#D07C3C", "r": 0.55, "n": "cobre", "v": null, "x": 1.9, "z": 29, "k": null}, "Zn": {"c": "#8A94A6", "r": 0.55, "n": "zinco", "v": null, "x": 1.7, "z": 30, "k": null}, "Au": {"c": "#EFB810", "r": 0.55, "n": "ouro", "v": null, "x": 2.5, "z": 79, "k": null}, "Br": {"c": "#A33A24", "r": 0.6, "n": "bromo", "v": 7, "x": 3.0, "z": 35, "k": [2, 8, 18, 7]}, "I": {"c": "#6B2FA0", "r": 0.64, "n": "iodo", "v": 7, "x": 2.7, "z": 53, "k": [2, 8, 18, 18, 7]}};
const M3={"H2": {"a": [["H", -0.37, 0, 0], ["H", 0.37, 0, 0]], "b": [[0, 1, 1]], "t": "H<sub>2</sub>", "i": "1 ligação simples"}, "Cl2": {"a": [["Cl", -0.995, 0, 0], ["Cl", 0.995, 0, 0]], "b": [[0, 1, 1]], "t": "Cl<sub>2</sub>", "i": "1 ligação simples"}, "O2": {"a": [["O", -0.605, 0, 0], ["O", 0.605, 0, 0]], "b": [[0, 1, 2]], "t": "O<sub>2</sub>", "i": "1 ligação dupla"}, "N2": {"a": [["N", -0.55, 0, 0], ["N", 0.55, 0, 0]], "b": [[0, 1, 3]], "t": "N<sub>2</sub>", "i": "1 ligação tripla"}, "HCl": {"a": [["H", -0.635, 0, 0], ["Cl", 0.635, 0, 0]], "b": [[0, 1, 1]], "t": "HCl", "i": "1 ligação simples"}, "H2O": {"a": [["O", 0, 0, 0], ["H", 0.759, -0.588, 0.0], ["H", -0.759, -0.588, 0.0]], "b": [[0, 1, 1], [0, 2, 1]], "t": "H<sub>2</sub>O", "i": "2 ligações simples O–H; ângulo de 104,5°"}, "NH3": {"a": [["N", 0, 0, 0], ["H", 0.0, -0.376, 0.937], ["H", -0.812, -0.376, -0.469], ["H", 0.812, -0.376, -0.469]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1]], "t": "NH<sub>3</sub>", "i": "3 ligações simples N–H; ângulo de cerca de 107°"}, "CH4": {"a": [["C", 0, 0, 0], ["H", 0.629, 0.629, 0.629], ["H", 0.629, -0.629, -0.629], ["H", -0.629, 0.629, -0.629], ["H", -0.629, -0.629, 0.629]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], "t": "CH<sub>4</sub>", "i": "4 ligações simples C–H; ângulo de 109,5°"}, "CO2": {"a": [["C", 0, 0, 0], ["O", 1.16, 0.0, 0.0], ["O", -1.16, 0.0, 0.0]], "b": [[0, 1, 2], [0, 2, 2]], "t": "CO<sub>2</sub>", "i": "2 ligações duplas C=O; molécula reta"}, "CCl4": {"a": [["C", 0, 0, 0], ["Cl", 1.022, 1.022, 1.022], ["Cl", 1.022, -1.022, -1.022], ["Cl", -1.022, 1.022, -1.022], ["Cl", -1.022, -1.022, 1.022]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], "t": "CCl<sub>4</sub>", "i": "4 ligações simples C–Cl"}, "C2H6": {"a": [["C", -0.77, 0, 0], ["C", 0.77, 0, 0], ["H", -1.134, 0.0, 1.027], ["H", -1.134, -0.89, -0.514], ["H", -1.134, 0.89, -0.514], ["H", 1.134, -0.0, -1.027], ["H", 1.134, 0.89, 0.514], ["H", 1.134, -0.89, 0.514]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]], "t": "etano, C<sub>2</sub>H<sub>6</sub>", "i": "C–C simples: 154 pm"}, "C2H4": {"a": [["C", -0.67, 0, 0], ["C", 0.67, 0, 0], ["H", -1.215, 0.944, 0], ["H", -1.215, -0.944, 0], ["H", 1.215, 0.944, 0], ["H", 1.215, -0.944, 0]], "b": [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], "t": "eteno, C<sub>2</sub>H<sub>4</sub>", "i": "C=C dupla: 134 pm"}, "C2H2": {"a": [["C", -0.6, 0, 0], ["C", 0.6, 0, 0], ["H", -1.66, 0, 0], ["H", 1.66, 0, 0]], "b": [[0, 1, 3], [0, 2, 1], [1, 3, 1]], "t": "etino, C<sub>2</sub>H<sub>2</sub>", "i": "C≡C tripla: 120 pm"}, "BF3": {"a": [["B", 0, 0, 0], ["F", 0.0, 1.31, 0.0], ["F", 1.134, -0.655, 0.0], ["F", -1.134, -0.655, 0.0]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1]], "t": "BF<sub>3</sub>", "i": "o boro fica com 6 elétrons"}, "PCl5": {"a": [["P", 0, 0, 0], ["Cl", 0.0, 2.14, 0.0], ["Cl", 0.0, -2.14, 0.0], ["Cl", 0.0, 0.0, 2.02], ["Cl", 1.749, 0.0, -1.01], ["Cl", -1.749, 0.0, -1.01]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]], "t": "PCl<sub>5</sub>", "i": "o fósforo fica com 10 elétrons"}, "SF6": {"a": [["S", 0, 0, 0], ["F", 1.56, 0.0, 0.0], ["F", -1.56, 0.0, 0.0], ["F", 0.0, 1.56, 0.0], ["F", 0.0, -1.56, 0.0], ["F", 0.0, 0.0, 1.56], ["F", 0.0, 0.0, -1.56]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]], "t": "SF<sub>6</sub>", "i": "o enxofre fica com 12 elétrons"}, "NaCl": {"a": [["Cl", -1.25, -1.25, -1.25], ["Na", -1.25, -1.25, 0.0], ["Cl", -1.25, -1.25, 1.25], ["Na", -1.25, 0.0, -1.25], ["Cl", -1.25, 0.0, 0.0], ["Na", -1.25, 0.0, 1.25], ["Cl", -1.25, 1.25, -1.25], ["Na", -1.25, 1.25, 0.0], ["Cl", -1.25, 1.25, 1.25], ["Na", 0.0, -1.25, -1.25], ["Cl", 0.0, -1.25, 0.0], ["Na", 0.0, -1.25, 1.25], ["Cl", 0.0, 0.0, -1.25], ["Na", 0.0, 0.0, 0.0], ["Cl", 0.0, 0.0, 1.25], ["Na", 0.0, 1.25, -1.25], ["Cl", 0.0, 1.25, 0.0], ["Na", 0.0, 1.25, 1.25], ["Cl", 1.25, -1.25, -1.25], ["Na", 1.25, -1.25, 0.0], ["Cl", 1.25, -1.25, 1.25], ["Na", 1.25, 0.0, -1.25], ["Cl", 1.25, 0.0, 0.0], ["Na", 1.25, 0.0, 1.25], ["Cl", 1.25, 1.25, -1.25], ["Na", 1.25, 1.25, 0.0], ["Cl", 1.25, 1.25, 1.25]], "b": [[0, 9, 0], [0, 3, 0], [0, 1, 0], [1, 10, 0], [1, 4, 0], [1, 2, 0], [2, 11, 0], [2, 5, 0], [3, 12, 0], [3, 6, 0], [3, 4, 0], [4, 13, 0], [4, 7, 0], [4, 5, 0], [5, 14, 0], [5, 8, 0], [6, 15, 0], [6, 7, 0], [7, 16, 0], [7, 8, 0], [8, 17, 0], [9, 18, 0], [9, 12, 0], [9, 10, 0], [10, 19, 0], [10, 13, 0], [10, 11, 0], [11, 20, 0], [11, 14, 0], [12, 21, 0], [12, 15, 0], [12, 13, 0], [13, 22, 0], [13, 16, 0], [13, 14, 0], [14, 23, 0], [14, 17, 0], [15, 24, 0], [15, 16, 0], [16, 25, 0], [16, 17, 0], [17, 26, 0], [18, 21, 0], [18, 19, 0], [19, 22, 0], [19, 20, 0], [20, 23, 0], [21, 24, 0], [21, 22, 0], [22, 25, 0], [22, 23, 0], [23, 26, 0], [24, 25, 0], [25, 26, 0]], "t": "sal, NaCl", "i": "cada íon tem 6 vizinhos de carga oposta (as linhas finas só marcam a posição)"}, "diamante": {"a": [["C", -1.785, -1.785, 0.0], ["C", -0.892, -0.892, 0.892], ["C", -1.785, 0.0, -1.785], ["C", -0.892, 0.892, -0.892], ["C", -1.785, 0.0, 1.785], ["C", -1.785, 1.785, 0.0], ["C", 0.0, -1.785, -1.785], ["C", 0.892, -0.892, -0.892], ["C", 0.0, -1.785, 1.785], ["C", 1.785, -1.785, 0.0], ["C", 0.0, 1.785, -1.785], ["C", 1.785, 0.0, -1.785], ["C", 0.0, 0.0, 0.0], ["C", 0.892, 0.892, 0.892], ["C", 0.0, 1.785, 1.785], ["C", 1.785, 0.0, 1.785], ["C", 1.785, 1.785, 0.0]], "b": [[0, 1, 1], [1, 4, 1], [1, 8, 1], [1, 12, 1], [2, 3, 1], [3, 5, 1], [3, 10, 1], [3, 12, 1], [6, 7, 1], [7, 9, 1], [7, 11, 1], [7, 12, 1], [12, 13, 1], [13, 14, 1], [13, 15, 1], [13, 16, 1]], "t": "diamante", "i": "cada carbono ligado a 4 vizinhos, em todas as direções"}, "grafite": {"a": [["C", -1.23, 1.9, 0.71], ["C", -2.46, 1.9, 1.42], ["C", -3.69, 1.9, 0.71], ["C", -3.69, 1.9, -0.71], ["C", -2.46, 1.9, -1.42], ["C", -1.23, 1.9, -0.71], ["C", 0.0, 1.9, 2.84], ["C", -1.23, 1.9, 3.55], ["C", -2.46, 1.9, 2.84], ["C", 0.0, 1.9, 1.42], ["C", 0.0, 1.9, -1.42], ["C", -2.46, 1.9, -2.84], ["C", -1.23, 1.9, -3.55], ["C", 0.0, 1.9, -2.84], ["C", 1.23, 1.9, 0.71], ["C", 1.23, 1.9, -0.71], ["C", 2.46, 1.9, 2.84], ["C", 1.23, 1.9, 3.55], ["C", 2.46, 1.9, 1.42], ["C", 2.46, 1.9, -1.42], ["C", 1.23, 1.9, -3.55], ["C", 2.46, 1.9, -2.84], ["C", 3.69, 1.9, 0.71], ["C", 3.69, 1.9, -0.71], ["C", -0.03, -1.9, 0.71], ["C", -1.26, -1.9, 1.42], ["C", -2.49, -1.9, 0.71], ["C", -2.49, -1.9, -0.71], ["C", -1.26, -1.9, -1.42], ["C", -0.03, -1.9, -0.71], ["C", 1.2, -1.9, 2.84], ["C", -0.03, -1.9, 3.55], ["C", -1.26, -1.9, 2.84], ["C", 1.2, -1.9, 1.42], ["C", 1.2, -1.9, -1.42], ["C", -1.26, -1.9, -2.84], ["C", -0.03, -1.9, -3.55], ["C", 1.2, -1.9, -2.84], ["C", 2.43, -1.9, 0.71], ["C", 2.43, -1.9, -0.71], ["C", 3.66, -1.9, 2.84], ["C", 2.43, -1.9, 3.55], ["C", 3.66, -1.9, 1.42], ["C", 3.66, -1.9, -1.42], ["C", 2.43, -1.9, -3.55], ["C", 3.66, -1.9, -2.84], ["C", 4.89, -1.9, 0.71], ["C", 4.89, -1.9, -0.71]], "b": [[0, 1, 1], [0, 5, 1], [0, 9, 1], [1, 2, 1], [1, 8, 1], [2, 3, 1], [3, 4, 1], [4, 5, 1], [4, 11, 1], [5, 10, 1], [6, 7, 1], [6, 9, 1], [6, 17, 1], [7, 8, 1], [9, 14, 1], [10, 13, 1], [10, 15, 1], [11, 12, 1], [12, 13, 1], [13, 20, 1], [14, 15, 1], [14, 18, 1], [15, 19, 1], [16, 17, 1], [16, 18, 1], [18, 22, 1], [19, 21, 1], [19, 23, 1], [20, 21, 1], [22, 23, 1], [24, 25, 1], [24, 29, 1], [24, 33, 1], [25, 26, 1], [25, 32, 1], [26, 27, 1], [27, 28, 1], [28, 29, 1], [28, 35, 1], [29, 34, 1], [30, 31, 1], [30, 33, 1], [30, 41, 1], [31, 32, 1], [33, 38, 1], [34, 37, 1], [34, 39, 1], [35, 36, 1], [36, 37, 1], [37, 44, 1], [38, 39, 1], [38, 42, 1], [39, 43, 1], [40, 41, 1], [40, 42, 1], [42, 46, 1], [43, 45, 1], [43, 47, 1], [44, 45, 1], [46, 47, 1]], "t": "grafite", "i": "cada carbono ligado a 3 vizinhos, em folhas soltas umas das outras"}, "grafeno": {"a": [["C", -3.69, 0, 0.71], ["C", -4.92, 0, 1.42], ["C", -6.15, 0, 0.71], ["C", -6.15, 0, -0.71], ["C", -4.92, 0, -1.42], ["C", -3.69, 0, -0.71], ["C", -2.46, 0, 2.84], ["C", -3.69, 0, 3.55], ["C", -4.92, 0, 2.84], ["C", -2.46, 0, 1.42], ["C", -1.23, 0, 4.97], ["C", -2.46, 0, 5.68], ["C", -3.69, 0, 4.97], ["C", -1.23, 0, 3.55], ["C", -2.46, 0, -1.42], ["C", -4.92, 0, -2.84], ["C", -3.69, 0, -3.55], ["C", -2.46, 0, -2.84], ["C", -1.23, 0, 0.71], ["C", -1.23, 0, -0.71], ["C", 0.0, 0, 2.84], ["C", 0.0, 0, 1.42], ["C", 1.23, 0, 4.97], ["C", 0.0, 0, 5.68], ["C", 1.23, 0, 3.55], ["C", -1.23, 0, -3.55], ["C", -3.69, 0, -4.97], ["C", -2.46, 0, -5.68], ["C", -1.23, 0, -4.97], ["C", 0.0, 0, -1.42], ["C", 0.0, 0, -2.84], ["C", 1.23, 0, 0.71], ["C", 1.23, 0, -0.71], ["C", 2.46, 0, 2.84], ["C", 2.46, 0, 1.42], ["C", 3.69, 0, 4.97], ["C", 2.46, 0, 5.68], ["C", 3.69, 0, 3.55], ["C", 1.23, 0, -3.55], ["C", 0.0, 0, -5.68], ["C", 1.23, 0, -4.97], ["C", 2.46, 0, -1.42], ["C", 2.46, 0, -2.84], ["C", 3.69, 0, 0.71], ["C", 3.69, 0, -0.71], ["C", 4.92, 0, 2.84], ["C", 4.92, 0, 1.42], ["C", 3.69, 0, -3.55], ["C", 2.46, 0, -5.68], ["C", 3.69, 0, -4.97], ["C", 4.92, 0, -1.42], ["C", 4.92, 0, -2.84], ["C", 6.15, 0, 0.71], ["C", 6.15, 0, -0.71]], "b": [[0, 1, 1], [0, 5, 1], [0, 9, 1], [1, 2, 1], [1, 8, 1], [2, 3, 1], [3, 4, 1], [4, 5, 1], [4, 15, 1], [5, 14, 1], [6, 7, 1], [6, 9, 1], [6, 13, 1], [7, 8, 1], [7, 12, 1], [9, 18, 1], [10, 11, 1], [10, 13, 1], [10, 23, 1], [11, 12, 1], [13, 20, 1], [14, 17, 1], [14, 19, 1], [15, 16, 1], [16, 17, 1], [16, 26, 1], [17, 25, 1], [18, 19, 1], [18, 21, 1], [19, 29, 1], [20, 21, 1], [20, 24, 1], [21, 31, 1], [22, 23, 1], [22, 24, 1], [22, 36, 1], [24, 33, 1], [25, 28, 1], [25, 30, 1], [26, 27, 1], [27, 28, 1], [28, 39, 1], [29, 30, 1], [29, 32, 1], [30, 38, 1], [31, 32, 1], [31, 34, 1], [32, 41, 1], [33, 34, 1], [33, 37, 1], [34, 43, 1], [35, 36, 1], [35, 37, 1], [37, 45, 1], [38, 40, 1], [38, 42, 1], [39, 40, 1], [40, 48, 1], [41, 42, 1], [41, 44, 1], [42, 47, 1], [43, 44, 1], [43, 46, 1], [44, 50, 1], [45, 46, 1], [46, 52, 1], [47, 49, 1], [47, 51, 1], [48, 49, 1], [50, 51, 1], [50, 53, 1], [52, 53, 1]], "t": "grafeno", "i": "uma única folha de carbono"}, "cobre": {"a": [["Cu", -1.15, -1.15, -1.15], ["Cu", -1.15, -1.15, 0.0], ["Cu", -1.15, -1.15, 1.15], ["Cu", -1.15, 0.0, -1.15], ["Cu", -1.15, 0.0, 0.0], ["Cu", -1.15, 0.0, 1.15], ["Cu", -1.15, 1.15, -1.15], ["Cu", -1.15, 1.15, 0.0], ["Cu", -1.15, 1.15, 1.15], ["Cu", 0.0, -1.15, -1.15], ["Cu", 0.0, -1.15, 0.0], ["Cu", 0.0, -1.15, 1.15], ["Cu", 0.0, 0.0, -1.15], ["Cu", 0.0, 0.0, 0.0], ["Cu", 0.0, 0.0, 1.15], ["Cu", 0.0, 1.15, -1.15], ["Cu", 0.0, 1.15, 0.0], ["Cu", 0.0, 1.15, 1.15], ["Cu", 1.15, -1.15, -1.15], ["Cu", 1.15, -1.15, 0.0], ["Cu", 1.15, -1.15, 1.15], ["Cu", 1.15, 0.0, -1.15], ["Cu", 1.15, 0.0, 0.0], ["Cu", 1.15, 0.0, 1.15], ["Cu", 1.15, 1.15, -1.15], ["Cu", 1.15, 1.15, 0.0], ["Cu", 1.15, 1.15, 1.15]], "b": [], "t": "cobre", "i": "átomos empilhados bem juntos, com elétrons livres entre eles"}};
const L2={"H2": {"a": [["H", 0, 0], ["H", 1, 0]], "b": [[0, 1, 1]], "l": {}}, "Cl2": {"a": [["Cl", 0, 0], ["Cl", 1, 0]], "b": [[0, 1, 1]], "l": {"0": [90, 180, 270], "1": [90, 0, 270]}}, "F2": {"a": [["F", 0, 0], ["F", 1, 0]], "b": [[0, 1, 1]], "l": {"0": [90, 180, 270], "1": [90, 0, 270]}}, "O2": {"a": [["O", 0, 0], ["O", 1, 0]], "b": [[0, 1, 2]], "l": {"0": [125, 235], "1": [55, 305]}}, "N2": {"a": [["N", 0, 0], ["N", 1, 0]], "b": [[0, 1, 3]], "l": {"0": [180], "1": [0]}}, "HCl": {"a": [["H", 0, 0], ["Cl", 1, 0]], "b": [[0, 1, 1]], "l": {"1": [90, 0, 270]}}, "HF": {"a": [["H", 0, 0], ["F", 1, 0]], "b": [[0, 1, 1]], "l": {"1": [90, 0, 270]}}, "H2O": {"a": [["H", -0.8, -0.6], ["O", 0, 0], ["H", 0.8, -0.6]], "b": [[0, 1, 1], [1, 2, 1]], "l": {"1": [55, 125]}}, "H2S": {"a": [["H", -0.8, -0.6], ["S", 0, 0], ["H", 0.8, -0.6]], "b": [[0, 1, 1], [1, 2, 1]], "l": {"1": [55, 125]}}, "NH3": {"a": [["N", 0, 0], ["H", -1, 0], ["H", 1, 0], ["H", 0, -1]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1]], "l": {"0": [90]}}, "PCl3": {"a": [["P", 0, 0], ["Cl", -1.1, 0], ["Cl", 1.1, 0], ["Cl", 0, -1.1]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1]], "l": {"0": [90], "1": [90, 180, 270], "2": [90, 0, 270], "3": [180, 270, 0]}}, "CH4": {"a": [["C", 0, 0], ["H", -1, 0], ["H", 1, 0], ["H", 0, -1], ["H", 0, 1]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], "l": {}}, "CCl4": {"a": [["C", 0, 0], ["Cl", -1.1, 0], ["Cl", 1.1, 0], ["Cl", 0, -1.1], ["Cl", 0, 1.1]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], "l": {"1": [90, 180, 270], "2": [90, 0, 270], "3": [180, 270, 0], "4": [180, 90, 0]}}, "CO2": {"a": [["O", -1, 0], ["C", 0, 0], ["O", 1, 0]], "b": [[0, 1, 2], [1, 2, 2]], "l": {"0": [125, 235], "2": [55, 305]}}, "HCN": {"a": [["H", -1, 0], ["C", 0, 0], ["N", 1, 0]], "b": [[0, 1, 1], [1, 2, 3]], "l": {"2": [0]}}, "CH2O": {"a": [["C", 0, 0], ["O", 0, 1], ["H", -0.85, -0.55], ["H", 0.85, -0.55]], "b": [[0, 1, 2], [0, 2, 1], [0, 3, 1]], "l": {"1": [35, 145]}}, "C2H6": {"a": [["C", 0, 0], ["C", 1, 0], ["H", -1, 0], ["H", 0, 1], ["H", 0, -1], ["H", 2, 0], ["H", 1, 1], ["H", 1, -1]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]], "l": {}}, "C2H4": {"a": [["C", 0, 0], ["C", 1, 0], ["H", -0.7, 0.75], ["H", -0.7, -0.75], ["H", 1.7, 0.75], ["H", 1.7, -0.75]], "b": [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], "l": {}}, "C2H2": {"a": [["H", -1, 0], ["C", 0, 0], ["C", 1, 0], ["H", 2, 0]], "b": [[0, 1, 1], [1, 2, 3], [2, 3, 1]], "l": {}}, "BF3": {"a": [["B", 0, 0], ["F", 0, 1], ["F", -0.9, -0.55], ["F", 0.9, -0.55]], "b": [[0, 1, 1], [0, 2, 1], [0, 3, 1]], "l": {"1": [90, 0, 180], "2": [120, 210, 300], "3": [60, 330, 240]}}, "BeCl2": {"a": [["Cl", -1.1, 0], ["Be", 0, 0], ["Cl", 1.1, 0]], "b": [[0, 1, 1], [1, 2, 1]], "l": {"0": [90, 180, 270], "2": [90, 0, 270]}}};
// DidatiClick · Química: simulações das apostilas Q01–Q27. Usa $, pick, rnd, msg, sg de assets/desafio.js.
// O início do arquivo (EL, M3, L2) é gerado por quimica/build/qmols.py.
const dec = (x, n = 1) => x.toFixed(n).replace('.', ',').replace('-', '−');
const chem = s => String(s).replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
const FAM = e => e == 'H' ? 1 : EL[e].v <= 2 ? EL[e].v : EL[e].v + 10;
const mdc = (a, b) => b ? mdc(b, a % b) : a;
const IONF = (m, x) => { const p = EL[m].v, n = 8 - EL[x].v, g = mdc(p, n); return [n / g, p / g]; };
const PARES = m => [L2[m].b.reduce((s, b) => s + b[2], 0), Object.values(L2[m].l).reduce((s, l) => s + l.length, 0)];
const DX = (a, b) => Math.round(Math.abs(EL[a].x - EL[b].x) * 10) / 10;
const ELIG = { 'H–H': 436, 'C–H': 413, 'O–H': 463, 'N–H': 391, 'C–C': 348, 'C=C': 614, 'C≡C': 839, 'C–O': 358, 'C=O': 799, 'N≡N': 945 };
const QUEBRA = [{ m: 'C2H4', l: [['C=C', 1], ['C–H', 4]] }, { m: 'CH4', l: [['C–H', 4]] }, { m: 'H2O', l: [['O–H', 2]] }, { m: 'NH3', l: [['N–H', 3]] },
  { m: 'C2H6', l: [['C–C', 1], ['C–H', 6]] }, { m: 'C2H2', l: [['C≡C', 1], ['C–H', 2]] }, { m: 'CO2', l: [['C=O', 2]] }, { m: 'CH3OH', l: [['C–H', 3], ['C–O', 1], ['O–H', 1]] }];
// t: 0 iônico, 1 molecular, 2 rede covalente, 3 metálico
const AMOSTRAS = [
  { n: 'óxido de magnésio, MgO', f: 'funde a 2 852 °C', s: 'não', a: 'fundida, conduz', m: 'quebra', t: 0 }, { n: 'sal de cozinha, NaCl', f: 'funde a 801 °C', s: 'não', a: 'dissolvida em água, conduz', m: 'quebra', t: 0 },
  { n: 'cloreto de potássio, KCl', f: 'funde a 770 °C', s: 'não', a: 'dissolvida em água, conduz', m: 'quebra', t: 0 }, { n: 'açúcar', f: 'derrete perto de 186 °C', s: 'não', a: 'dissolve em água, mas não conduz', m: 'esfarela', t: 1 },
  { n: 'parafina', f: 'funde perto de 60 °C', s: 'não', a: 'não dissolve em água', m: 'esfarela', t: 1 }, { n: 'naftalina', f: 'funde a 80 °C', s: 'não', a: 'não dissolve em água', m: 'esfarela', t: 1 },
  { n: 'quartzo, SiO2', f: 'funde perto de 1 710 °C', s: 'não', a: 'não dissolve em água', m: 'muito duro, risca o vidro', t: 2 }, { n: 'diamante', f: 'não funde nem a 3 000 °C', s: 'não', a: 'não dissolve em água', m: 'muito duro, risca o vidro', t: 2 },
  { n: 'cobre', f: 'funde a 1 085 °C', s: 'sim', a: 'não dissolve em água', m: 'amassa', t: 3 }, { n: 'alumínio', f: 'funde a 660 °C', s: 'sim', a: 'não dissolve em água', m: 'amassa', t: 3 }, { n: 'ferro', f: 'funde a 1 538 °C', s: 'sim', a: 'não dissolve em água', m: 'amassa', t: 3 }];
const TIPOS = ['iônico', 'molecular', 'rede covalente', 'metálico'];
const TRAB = [
  { q: 'Um cabo de energia entre dois postes: conduz bem, é leve e vira fio.', o: ['diamante', 'alumínio', 'sal', 'plástico'], r: 1, e: 'Alumínio: elétrons livres conduzem, e as camadas deslizam para virar fio.' },
  { q: 'A ponta de uma broca que fura concreto.', o: ['ouro', 'parafina', 'diamante', 'sal'], r: 2, e: 'Diamante: uma rede de ligações covalentes em todas as direções.' },
  { q: 'A capa que isola um fio elétrico.', o: ['cobre', 'plástico', 'grafite', 'alumínio'], r: 1, e: 'No plástico os elétrons ficam presos em ligações covalentes: ele não conduz.' },
  { q: 'O tijolo que reveste um forno a mais de 1 500 °C.', o: ['óxido de magnésio', 'açúcar', 'alumínio', 'naftalina'], r: 0, e: 'MgO: íons 2+ e 2− se atraem com muita força, e ele só funde a 2 852 °C.' },
  { q: 'Um sólido para lubrificar uma fechadura sem usar óleo.', o: ['quartzo', 'sal', 'diamante', 'grafite'], r: 3, e: 'No grafite, as folhas escorregam umas sobre as outras.' },
  { q: 'O fundo de uma panela que precisa espalhar o calor depressa.', o: ['vidro', 'cobre', 'madeira', 'plástico'], r: 1, e: 'No cobre, os elétrons livres levam o calor de um lado para o outro.' },
  { q: 'Uma substância que, dissolvida no soro, ajuda a conduzir os sinais dos nervos.', o: ['cloreto de sódio', 'parafina', 'quartzo', 'açúcar'], r: 0, e: 'Ao dissolver, o NaCl libera os íons Na⁺ e Cl⁻, que se movem no líquido.' },
  { q: 'O fio de um stent que se abre sozinho com o calor do corpo.', o: ['ouro puro', 'nitinol', 'ferro', 'vidro'], r: 1, e: 'O nitinol, liga de níquel e titânio, recupera a forma ao ser aquecido.' }];

const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="Poppins,sans-serif" font-size="${o.fs || 13}" font-weight="${o.w || 600}" fill="${o.c || '#0E2354'}" text-anchor="${o.a || 'middle'}">${s}</text>`;
const C = (x, y, r, f, s = 'none', w = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const SVG = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const escuro = e => ['H', 'S', 'He', 'Ne'].includes(e) ? '#0E2354' : '#fff';
const chipsQ = (id, l, v) => `<div class="chips" id="${id}">` + l.map((t, k) => `<button type="button" data-v="${k}"${k == v ? ' class="on"' : ''}>${t}</button>`).join('') + '</div>';
function chipsOn(id, cb) { document.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { document.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle('on', x == b)); cb(+b.dataset.v); }); }
const slQ = (id, r, a, b, v, st = 1) => `<div class="sl"><b>${r}</b><input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}" aria-label="${r}"><span id="${id}v"></span></div>`;
const ladoE = [[0, -1], [1, 0], [0, 1], [-1, 0]];
// símbolo de Lewis com n pontos
function lewisSym(e, n, x, y, fs = 34, cor = '#2457D6') {
  let b = T(x, y + fs * .36, e, { fs, w: 700 }); const d = fs * .78, hw = d + (e.length > 1 ? 5 : 0);
  for (let j = 0; j < n; j++) { const k = j % 4, dup = n - 4 > k, off = dup ? (j < 4 ? -6 : 6) : 0, [px, py] = ladoE[k]; b += C(x + px * hw + (px ? 0 : off), y + py * d + (py ? 0 : off), 3.6, cor); }
  return b;
}
function lewisSVG(k, w = 260, est) {
  const m = L2[k], U = 70, pad = 40, P = m.a.map(a => [a[1] * U, -a[2] * U]), x0 = Math.min(...P.map(p => p[0])) - pad, y0 = Math.min(...P.map(p => p[1])) - pad;
  const W = Math.max(...P.map(p => p[0])) + pad - x0, H = Math.max(...P.map(p => p[1])) + pad - y0; P.forEach(p => { p[0] -= x0; p[1] -= y0; }); let g = '';
  m.b.forEach(([i, j, o], bi) => {
    if (est) o = est.b[bi]; const [x1, y1] = P[i], [x2, y2] = P[j], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; let s = '';
    for (let q = 0; q < o; q++) { const f = (q - (o - 1) / 2) * 8; s += `<line x1="${x1 + ux * 19 - uy * f}" y1="${y1 + uy * 19 + ux * f}" x2="${x2 - ux * 19 - uy * f}" y2="${y2 - uy * 19 + ux * f}" stroke="#F7821F" stroke-width="3.4" stroke-linecap="round"/>`; }
    if (est) s += `<line x1="${x1 + ux * 16}" y1="${y1 + uy * 16}" x2="${x2 - ux * 16}" y2="${y2 - uy * 16}" stroke="transparent" stroke-width="30"/>`;
    g += est ? `<g data-b="${bi}" style="cursor:pointer">${s}</g>` : s;
  });
  m.a.forEach(([e], i) => {
    const [x, y] = P[i]; let an = m.l[i] || []; let s = '';
    if (est) { // ângulos livres: longe das ligações
      const oc = m.b.filter(b => b[0] == i || b[1] == i).map(b => { const q = P[b[0] == i ? b[1] : b[0]]; return Math.atan2(y - q[1], q[0] - x) * 180 / Math.PI; }); an = [];
      for (let q = 0; q < est.l[i]; q++) { let best = 0, bd = -1; for (let a = 0; a < 360; a += 15) { const d = Math.min(...oc.concat(an).map(o => { const z = Math.abs(((a - o) % 360 + 540) % 360 - 180); return z; })); if (d > bd) { bd = d; best = a; } } an.push(best); }
    }
    an.forEach(a => { a = a * Math.PI / 180; const dx = Math.cos(a), dy = -Math.sin(a), r = 24; s += C(x + dx * r - dy * 5, y + dy * r + dx * 5, 3.2, '#2457D6') + C(x + dx * r + dy * 5, y + dy * r - dx * 5, 3.2, '#2457D6'); });
    s += T(x, y + 9, e, { fs: 26, w: 700 }); if (est) s = C(x, y, 28, 'transparent') + s;
    g += est && e != 'H' ? `<g data-a="${i}" style="cursor:pointer">${s}</g>` : s;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="${Math.min(w, W * 1.2)}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
}
const QW = {};
// ---------- moléculas e cristais em 3D ----------
QW.mol = function (el, p) {
  const L = p.lista; el.innerHTML = (L.length > 1 ? chipsQ('ml', L.map(k => M3[k].t), 0) : '') + '<div class="fig" style="border-style:solid;padding:0"><canvas id="cv" style="width:100%;max-width:440px;touch-action:none;cursor:grab"></canvas></div>' +
    '<div class="row" style="justify-content:center"><button class="alt" id="zm" type="button" aria-label="diminuir">−</button><button class="alt" id="zp" type="button" aria-label="aumentar">+</button><button class="alt" id="gi" type="button">Parar o giro</button></div><div class="nota" id="nt"></div><div class="chips" id="lg" style="margin-top:8px"></div>';
  const cv = $('cv'), N = 440, H = 360, dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = N * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
  let k = L[0], ax = -.35, ay = .5, z = 1, giro = true, drag = null;
  const luz = h => { const n = parseInt(h.slice(1), 16), f = c => Math.round(c * .55); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  function des() {
    const m = M3[k], cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay); let R = 0;
    const P = m.a.map(([e, x, y, w]) => { R = Math.max(R, Math.hypot(x, y, w)); const X = x * cy + w * sy, Z = -x * sy + w * cy; return [X, y * cx - Z * sx, y * sx + Z * cx, e]; });
    const S = Math.min(N, H) / 2 / (R + .75) * z, muitos = m.a.length > 12 && !['NaCl', 'cobre'].includes(k), it = [];
    m.b.forEach(([i, j, o]) => it.push([(P[i][2] + P[j][2]) / 2 - .05, () => {
      const x1 = N / 2 + P[i][0] * S, y1 = H / 2 - P[i][1] * S, x2 = N / 2 + P[j][0] * S, y2 = H / 2 - P[j][1] * S, l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / l, ny = (x2 - x1) / l;
      g.lineCap = 'round'; g.strokeStyle = o ? '#8A94A6' : '#B8C2D9'; g.lineWidth = !o ? 1.2 : muitos ? 4 : o == 1 ? 9 : 6;
      for (let q = 0; q < Math.max(1, o); q++) { const f = o ? (q - (o - 1) / 2) * 12 : 0; g.beginPath(); g.moveTo(x1 + nx * f, y1 + ny * f); g.lineTo(x2 + nx * f, y2 + ny * f); g.stroke(); }
    }]));
    P.forEach(([X, Y, Z, e]) => it.push([Z, () => {
      const x = N / 2 + X * S, y = H / 2 - Y * S, r = EL[e].r * S * (muitos ? .55 : 1) * (1 + .1 * Z / (R || 1)), q = g.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r);
      q.addColorStop(0, '#fff'); q.addColorStop(.35, EL[e].c); q.addColorStop(1, luz(EL[e].c)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }]));
    g.clearRect(0, 0, N, H); it.sort((a, b) => a[0] - b[0]).forEach(t => t[1]());
  }
  function info() { $('nt').innerHTML = `<b>${M3[k].t}</b>: ${M3[k].i}.`; const es = [...new Set(M3[k].a.map(a => a[0]))]; $('lg').innerHTML = es.map(e => `<span style="display:inline-flex;align-items:center;gap:6px;margin-right:10px;font-size:14px"><i style="width:16px;height:16px;border-radius:50%;background:${EL[e].c};border:1px solid #9AA8C7"></i>${k == 'NaCl' ? (e == 'Na' ? 'Na⁺ (cátion)' : 'Cl⁻ (ânion)') : EL[e].n}</span>`).join(''); }
  if (L.length > 1) chipsOn('ml', v => { k = L[v]; z = 1; info(); des(); });
  cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (!drag) return; ay += (e.clientX - drag[0]) * .01; ax += (e.clientY - drag[1]) * .01; drag = [e.clientX, e.clientY]; des(); };
  cv.onpointerup = cv.onpointercancel = () => drag = null;
  $('zm').onclick = () => { z = Math.max(.6, z / 1.15); des(); }; $('zp').onclick = () => { z = Math.min(2.5, z * 1.15); des(); };
  $('gi').onclick = () => { giro = !giro; $('gi').textContent = giro ? 'Parar o giro' : 'Girar sozinho'; };
  (function q() { if (giro && !drag) { ay += .008; des(); } requestAnimationFrame(q); })(); info(); des();
};
// ---------- energia × distância ----------
QW.energia = function (el) {
  el.innerHTML = '<div class="fig" id="fg"></div>' + slQ('r', 'distância', 50, 310, 300) + '<div class="nota" id="nt"></div>';
  const E = r => 436 * ((1 - Math.exp(-1.94 * (r - .74))) ** 2 - 1), sx = r => 44 + (r - .4) / 2.8 * 296, sy = e => 210 - e * .2; let c = '';
  for (let r = 47; r <= 312; r += 3) { const y = sy(E(r / 100)); if (y > 128) c += (c ? 'L' : 'M') + sx(r / 100).toFixed(1) + ',' + y.toFixed(1); }
  const f = () => {
    const r = +$('r').value / 100, e = E(r), d = r * 62, o = Math.max(0, 1 - Math.abs(r - .74) / 1.2); $('rv').textContent = Math.round(r * 100) + ' pm';
    let g = [180 - d / 2, 180 + d / 2].map(x => C(x, 58, 44, 'rgba(36,87,214,.16)')).join('') + `<ellipse cx="180" cy="58" rx="${10 + 14 * o}" ry="26" fill="rgba(247,130,31,${.45 * o})"/>` + [180 - d / 2, 180 + d / 2].map(x => C(x, 58, 8, '#DC2626') + T(x, 63, '+', { c: '#fff', fs: 14 })).join('');
    g += `<line x1="44" y1="124" x2="44" y2="312" stroke="#0E2354" stroke-width="2"/><line x1="44" y1="210" x2="350" y2="210" stroke="#9AA8C7" stroke-dasharray="5 4"/><path d="${c}" fill="none" stroke="#2457D6" stroke-width="3"/>` + C(sx(r), Math.max(130, sy(e)), 8, '#F7821F', '#fff', 2) + T(56, 140, 'energia', { a: 'start', fs: 12 }) + T(350, 328, 'distância entre os núcleos →', { a: 'end', fs: 12 }) + T(350, 204, 'separados: zero', { a: 'end', fs: 11, c: '#6B7280' });
    $('fg').innerHTML = SVG(360, 336, g);
    $('nt').innerHTML = `Energia: <b>${sg(Math.round(e))} kJ/mol</b>. ` + (Math.abs(r - .74) < .035 ? '<b>Distância ideal!</b> A energia é a menor possível: a ligação está formada.' : r < .74 ? 'Perto demais: os núcleos positivos se repelem e a energia sobe.' : r > 2.2 ? 'Longe: os átomos quase não se percebem.' : 'O núcleo de um atrai o elétron do outro: a energia está caindo.');
  }; $('r').oninput = f; f();
};
// ---------- camadas e Lewis ----------
QW.atomo = function (el) {
  const L = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  el.innerHTML = chipsQ('ce', L, 16) + '<div class="fig" id="fg"></div><div class="nota" id="nt"></div>';
  const f = i => {
    const e = L[i], a = EL[e]; let g = C(115, 118, 18, a.c) + T(115, 123, e, { c: escuro(e), w: 700, fs: 14 });
    a.k.forEach((n, q) => { const R = 38 + q * 22, u = q == a.k.length - 1; g += C(115, 118, R, 'none', u ? '#2457D6' : '#C9D2E6', u ? 2 : 1.3); for (let k = 0; k < n; k++) { const t = -Math.PI / 2 + 2 * Math.PI * k / n; g += C(115 + R * Math.cos(t), 118 + R * Math.sin(t), 4.6, u ? '#2457D6' : '#8A97B2'); } });
    g += lewisSym(e, a.v, 295, 108, 38) + T(295, 172, 'símbolo de Lewis', { fs: 12, c: '#6B7280' }); $('fg').innerHTML = SVG(360, 236, g);
    const alvo = i < 2 ? 2 : 8, fl = alvo - a.v; $('nt').innerHTML = `<b>${a.n[0].toUpperCase() + a.n.slice(1)}</b> (Z = ${a.z}): camadas ${a.k.join(', ')}. Elétrons de valência: <b>${a.v}</b>. ` +
      (!fl ? 'Última camada completa: é um gás nobre.' : ['Li', 'Be', 'Na', 'Mg', 'Al', 'K', 'Ca'].includes(e) ? `Metal: tende a ceder ${a.v}.` : e == 'B' ? 'Costuma compartilhar os 3 e ficar com 6: é uma exceção ao octeto.' : `Faltam <b>${fl}</b> para ${alvo}: tende a receber ou compartilhar ${fl}.`);
  }; chipsOn('ce', f); f(16);
};
// ---------- transferência iônica ----------
QW.ionica = function (el) {
  const M = ['Li', 'Na', 'K', 'Mg', 'Ca', 'Al'], X = ['F', 'Cl', 'Br', 'O', 'S', 'N']; let m = 3, x = 1, a = 1, b = 1;
  const st = (id, r) => `<div class="ctl" style="display:flex;gap:8px;align-items:center;margin:8px 0"><b style="min-width:120px" id="${id}r">${r}</b><button type="button" id="${id}m" aria-label="menos">−</button><span id="${id}n" style="font-size:20px;font-weight:700;min-width:24px;text-align:center"></span><button type="button" id="${id}p" aria-label="mais">+</button></div>`;
  el.innerHTML = '<p style="margin:0 0 4px"><b>Metal</b></p>' + chipsQ('cm', M, m) + '<p style="margin:8px 0 4px"><b>Ametal</b></p>' + chipsQ('cx', X, x) + st('a', '') + st('b', '') + '<div class="fig" id="fg"></div><div id="dm"></div>';
  const f = () => {
    const p = EL[M[m]].v, n = 8 - EL[X[x]].v, Q = a * p - b * n; $('ar').textContent = EL[M[m]].n; $('br').textContent = EL[X[x]].n; $('an').textContent = a; $('bn').textContent = b;
    let g = T(90, 18, `cedem ${a * p}`, { c: '#C2560C' }) + T(270, 18, `podem receber ${b * n}`, { c: '#2457D6' }), sob = b * n, tr = a * p; const sup = ['', '⁺', '²⁺', '³⁺'], sm = ['', '⁻', '²⁻', '³⁻'];
    for (let i = 0; i < a; i++) { const y = 56 + i * 58; g += C(90, y, 23, EL[M[m]].c) + T(90, y + 5, M[m] + sup[p], { c: '#fff', w: 700, fs: 14 }); }
    let rest = Math.min(tr, sob);
    for (let i = 0; i < b; i++) { const y = 56 + i * 58, q = Math.min(n, rest); rest -= q; g += C(270, y, 26, EL[X[x]].c) + T(270, y + 5, X[x] + sm[q], { c: escuro(X[x]), w: 700, fs: 14 }); for (let k = 0; k < 8; k++) { const t = -Math.PI / 2 + k * Math.PI / 4, on = k < EL[X[x]].v + q; g += C(270 + 34 * Math.cos(t), y + 34 * Math.sin(t) * .84, 4, on ? (k < EL[X[x]].v ? '#2457D6' : '#F7821F') : '#fff', on ? 'none' : '#9AA8C7', 1.4); } }
    g += `<path d="M128 56 H222" stroke="#F7821F" stroke-width="3" marker-end="url(#s)"/><defs><marker id="s" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="#F7821F"/></marker></defs>` + T(175, 48, `${Math.min(tr, sob)} elétron${Math.min(tr, sob) > 1 ? 's' : ''}`, { fs: 12, c: '#C2560C' });
    $('fg').innerHTML = SVG(360, 92 + 58 * (Math.max(a, b) - 1), g); const [ia, ib] = IONF(M[m], X[x]);
    if (Q > 0) msg('dm', `Sobra${Q > 1 ? 'm' : ''} ${Q} elétron${Q > 1 ? 's' : ''} no metal. Acrescente ${EL[X[x]].n}.`, 'info'); else if (Q < 0) msg('dm', `Falta${Q < -1 ? 'm' : ''} ${-Q} elétron${Q < -1 ? 's' : ''}. Acrescente ${EL[M[m]].n}.`, 'info');
    else if (a == ia) msg('dm', `Carga total zero! Fórmula: <b>${chem(M[m] + (ia > 1 ? ia : '') + X[x] + (ib > 1 ? ib : ''))}</b>. Conta: ${a} × (+${p}) + ${b} × (−${n}) = 0.`, 'ok'); else msg('dm', 'A carga deu zero, mas dá para simplificar: use os menores números possíveis.', 'info');
  };
  chipsOn('cm', v => { m = v; a = b = 1; f(); }); chipsOn('cx', v => { x = v; a = b = 1; f(); });
  $('am').onclick = () => { a = Math.max(1, a - 1); f(); }; $('ap').onclick = () => { a = Math.min(6, a + 1); f(); }; $('bm').onclick = () => { b = Math.max(1, b - 1); f(); }; $('bp').onclick = () => { b = Math.min(6, b + 1); f(); }; f();
};
// ---------- monte a molécula ----------
QW.monta = function (el) {
  const L = ['H2O', 'HCl', 'O2', 'NH3', 'N2', 'CO2', 'CH4', 'HCN', 'CH2O', 'C2H4', 'C2H2', 'PCl3']; let i = 0, s, ac = 0;
  el.innerHTML = '<div class="placar" id="pl"></div><div class="dq" id="dq"></div><div class="fig" id="fg"></div><div class="nota" id="nt"></div><div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">OK</button><button class="alt" id="nv" type="button">Outra molécula</button></div><div id="dm"></div>';
  const novo = () => { const m = L2[L[i % L.length]]; s = { b: m.b.map(() => 1), l: m.a.map(() => 0), f: false }; msg('dm', ''); f(); };
  const em = (m, k) => 2 * s.l[k] + m.b.reduce((t, b, q) => t + (b[0] == k || b[1] == k ? 2 * s.b[q] : 0), 0);
  const f = () => {
    const k = L[i % L.length], m = L2[k], tot = m.a.reduce((t, a) => t + EL[a[0]].v, 0) / 2, us = s.b.reduce((a, b) => a + b, 0) + s.l.reduce((a, b) => a + b, 0);
    $('pl').textContent = `Moléculas montadas: ${ac}`; $('dq').innerHTML = `Monte <span class="k">${chem(k)}</span>`; $('fg').innerHTML = lewisSVG(k, 320, s);
    $('nt').innerHTML = `Pares usados: <b>${us} de ${tot}</b>. Elétrons em volta: ` + m.a.map((a, q) => { const n = em(m, q), al = a[0] == 'H' ? 2 : 8; return `<span style="color:${n == al ? '#15803D' : '#B91C1C'};font-weight:700">${a[0]} ${n}</span>`; }).join(' · ');
    if (s.f) return;
    $('fg').querySelectorAll('[data-b]').forEach(g => g.onclick = () => { const q = +g.dataset.b, t = m.a[m.b[q][0]][0] == 'H' || m.a[m.b[q][1]][0] == 'H'; s.b[q] = t ? 1 : s.b[q] % 3 + 1; if (t) msg('dm', 'O hidrogênio só faz ligação simples.', 'info'); f(); });
    $('fg').querySelectorAll('[data-a]').forEach(g => g.onclick = () => { const q = +g.dataset.a; s.l[q] = (s.l[q] + 1) % 4; f(); });
  };
  $('ok').onclick = () => {
    if (s.f) return; const m = L2[L[i % L.length]], tot = m.a.reduce((t, a) => t + EL[a[0]].v, 0) / 2, us = s.b.reduce((a, b) => a + b, 0) + s.l.reduce((a, b) => a + b, 0), oc = m.a.every((a, q) => em(m, q) == (a[0] == 'H' ? 2 : 8));
    if (oc && us == tot) { s.f = true; ac++; f(); msg('dm', 'Certo! Todos completaram o octeto (o H, com 2), e os elétrons bateram com o total.', 'ok'); }
    else msg('dm', us > tot ? 'Há pares demais: você passou do total de elétrons de valência. Troque pares livres por ligações.' : us < tot ? 'Ainda faltam pares para usar. Toque num átomo para acrescentar pares livres.' : 'O total de pares está certo, mas algum átomo não tem 8. Experimente uma ligação dupla ou tripla.', 'bad');
  }; $('nv').onclick = () => { i++; novo(); }; novo();
};
// ---------- mar de elétrons ----------
QW.metal = function (el) {
  el.innerHTML = '<div class="fig" style="padding:0"><canvas id="cv" style="width:100%;max-width:440px"></canvas></div>' + slQ('v', 'pilha', 0, 9, 0) + slQ('t', 'temperatura', 0, 100, 20, 5) + '<div class="nota" id="nt"></div>';
  const cv = $('cv'), N = 440, H = 230, d = Math.min(2, window.devicePixelRatio || 1); cv.width = N * d; cv.height = H * d; const g = cv.getContext('2d'); g.scale(d, d); let t = 0;
  const E = Array.from({ length: 34 }, () => ({ x: rnd(40, 400), y: rnd(36, 196), a: Math.random() * 6.3 }));
  const lei = () => { const V = +$('v').value, K = +$('t').value; $('vv').textContent = V + ' V'; $('tv').textContent = K + ' °C'; $('nt').innerHTML = V ? `Os elétrons continuam agitados, mas agora <b>andam para o polo positivo</b>: há corrente. ${K > 60 ? 'Com o fio quente, os cátions vibram mais e atrapalham a passagem: a corrente diminui.' : 'Os cátions ficam no lugar.'} Corrente relativa: <b>${dec(V / (1 + .004 * (K - 20)), 1)}</b>.` : 'Sem pilha, os elétrons se agitam para todos os lados. Ninguém avança em média: <b>não há corrente</b>.'; };
  $('v').oninput = $('t').oninput = lei; lei();
  (function q() {
    t++; const V = +$('v').value, K = +$('t').value; g.clearRect(0, 0, N, H); g.fillStyle = '#FFF3D6'; g.beginPath(); g.roundRect(28, 24, 384, 184, 12); g.fill(); g.fillStyle = '#6B7280'; g.fillRect(8, 24, 20, 184); g.fillRect(412, 24, 20, 184);
    g.font = '700 20px Poppins,sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff'; if (V) { g.fillText('−', 18, 122); g.fillText('+', 422, 122); }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const a = .6 + K * .035, x = 54 + i * 47 + Math.sin(t * .3 + i * 7 + j) * a, y = 46 + j * 47 + Math.cos(t * .33 + i + j * 5) * a; g.fillStyle = EL.Cu.c; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 16px Poppins,sans-serif'; g.fillText('+', x, y + 6); }
    E.forEach(e => { if (Math.random() < .08) e.a = Math.random() * 6.3; e.x += Math.cos(e.a) * 1.5 + V * .3 / (1 + .004 * (K - 20)); e.y += Math.sin(e.a) * 1.5; if (e.x > 408) e.x = 34; if (e.x < 32) e.x = V ? 34 : 406; if (e.y < 30 || e.y > 202) { e.a = -e.a; e.y = Math.min(202, Math.max(30, e.y)); } g.fillStyle = '#2457D6'; g.beginPath(); g.arc(e.x, e.y, 4.5, 0, 7); g.fill(); });
    requestAnimationFrame(q);
  })();
};
// ---------- pancada ----------
QW.desliza = function (el) {
  let k = 0; el.innerHTML = chipsQ('cm', ['metal', 'sal (iônico)'], 0) + '<div class="fig" id="fg"></div>' + slQ('f', 'empurrão', 0, 100, 0) + '<div id="dm"></div>';
  const f = () => {
    const F = +$('f').value, P = 42; $('fv').textContent = F + '%'; let g = '', q = k && F > 70, dx = k ? Math.min(F, 70) / 70 * P : F / 100 * 2 * P, up = q ? (F - 70) * 1.3 : 0;
    if (!k) g += `<rect x="42" y="42" width="${6 * P + dx * .5}" height="${4 * P + 6}" rx="14" fill="#FFF3D6"/>`;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const t = j < 2, x = 66 + i * P + (t ? dx : 0), y = 66 + j * P - (t ? up : 0); if (k) { const p = (i + j) % 2; g += C(x, y, p ? 14 : 20, p ? EL.Na.c : EL.Cl.c) + T(x, y + 6, p ? '+' : '−', { c: '#fff', fs: 18, w: 700 }); } else g += C(x, y, 15, EL.Cu.c) + T(x, y + 6, '+', { c: '#fff', fs: 17, w: 700 }); }
    if (!k) for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) g += C(86 + i * P + dx * (j < 1 ? 1 : j < 2 ? .5 : 0) + ((i * 7 + j * 5) % 9 - 4), 87 + j * P + ((i * 5 + j) % 7 - 3), 4.2, '#2457D6');
    if (F) g += `<path d="M8 86 h26 m-10 -8 l10 8 l-10 8" fill="none" stroke="#F7821F" stroke-width="5" stroke-linecap="round"/>`; $('fg').innerHTML = SVG(410, 230, g.includes('y="-') ? g : g);
    msg('dm', !k ? (F ? 'As camadas deslizam, e o mar de elétrons continua em volta de todos: o metal <b>amassa</b>, mas não quebra.' : 'Empurre as camadas de cima.') : q ? 'Carga igual ficou de frente para carga igual. Repulsão: o cristal <b>quebrou</b>.' : F > 40 ? 'Atenção: + está chegando perto de +, e − perto de −…' : 'Cada íon tem vizinhos de carga oposta. Empurre as camadas de cima.', q ? 'bad' : k ? 'info' : F ? 'ok' : 'info');
  }; chipsOn('cm', v => { k = v; $('f').value = 0; f(); }); $('f').oninput = f; f();
};
// ---------- ligas ----------
QW.liga = function (el) {
  const L = [['latão', 'Cu', 'zinco', 40, '#8FA3BF', 0, 14.5, 'chaves e torneiras (cerca de 30% de zinco)'], ['bronze', 'Cu', 'estanho', 20, '#C9CED8', 0, 16, 'sinos e medalhas (cerca de 10% a 20% de estanho)'], ['aço', 'Fe', 'carbono', 2, '#1F2937', 1, 5, 'prédios e ferramentas (até 2% de carbono)'], ['ouro com cobre', 'Au', 'cobre', 40, '#D07C3C', 0, 11, 'joias de 18 quilates (25% de outros metais)']]; let k = 0;
  const O = [23, 8, 31, 3, 18, 37, 12, 27, 1, 34, 20, 10, 29, 5, 39, 15, 25, 36, 7, 17]; el.innerHTML = chipsQ('cl', L.map(l => l[0]), 0) + '<div class="fig" id="fg"></div>' + slQ('p', 'mistura', 0, 20, 0) + '<div class="nota" id="nt"></div>';
  const f = () => {
    const l = L[k], n = +$('p').value, pc = l[3] * n / 20; $('pv').textContent = dec(pc, l[3] < 5 ? 1 : 0) + '%'; let g = '', on = O.slice(0, Math.round(l[5] ? n * .9 : pc / 100 * 40));
    for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const x = 40 + i * 32 + (j % 2 ? 16 : 0), y = 26 + j * 28, q = on.includes(j * 8 + i); g += C(x, y, q && !l[5] ? l[6] : 15.5, q && !l[5] ? l[4] : k == 2 ? '#9AA3B2' : EL[l[1]].c); }
    if (l[5]) on.forEach(o => { const j = Math.floor(o / 8), i = o % 8; g += C(56 + i * 32 + (j % 2 ? 16 : 0), 36 + j * 28, 5.4, l[4], '#fff', 1); });
    const D = Math.round(20 + 70 * Math.sqrt(n / 20)); g += T(24, 184, 'dificuldade de deslizar', { a: 'start', fs: 12 }) + `<rect x="24" y="190" width="290" height="14" rx="7" fill="#E5E9F2"/><rect x="24" y="190" width="${290 * D / 100}" height="14" rx="7" fill="#F7821F"/>`;
    $('fg').innerHTML = SVG(340, 214, g); $('nt').innerHTML = n ? (l[5] ? 'O carbono é pequeno: ele se <b>encaixa nos espaços</b> entre os átomos de ferro e trava as camadas.' : `Os átomos de ${l[2]} <b>tomam o lugar</b> de alguns átomos. Como têm outro tamanho, as camadas engancham.`) + ` Uso: ${l[7]}. <span class="muted">A barra é uma comparação ilustrativa.</span>` : 'Metal puro: as camadas são lisas e deslizam com facilidade. O material é macio.';
  }; chipsOn('cl', v => { k = v; $('p').value = 0; f(); }); $('p').oninput = f; f();
};
// ---------- eletronegatividade ----------
const tipoLig = (a, b) => { const d = DX(a, b), me = e => ['Li', 'Be', 'Na', 'Mg', 'Al', 'K', 'Ca'].includes(e); if (me(a) && me(b)) return 'dois metais: ligação metálica'; return d == 0 ? 'covalente apolar' : me(a) != me(b) && d > 1.7 ? 'predomina o caráter iônico' : 'covalente polar' + (d <= .4 ? ', quase apolar' : ''); };
QW.tabela = function (el) {
  const R = [['H'], ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'], ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'], ['K', 'Ca', '', '', '', '', 'Br'], ['', '', '', '', '', '', 'I']]; let s = [];
  el.innerHTML = '<div id="tb" style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:8px 0"></div><div class="nota" id="nt"></div>';
  const f = () => {
    $('tb').innerHTML = R.map(l => Array.from({ length: 7 }, (_, i) => { const e = l[i]; if (!e) return '<span></span>'; const t = (EL[e].x - .8) / 3.2; return `<button type="button" data-e="${e}" style="padding:7px 0;color:#0E2354;background:rgb(255,${Math.round(243 - 118 * t)},${Math.round(228 - 200 * t)});border:3px solid ${s.includes(e) ? '#0E2354' : 'transparent'}"><b>${e}</b><br><span style="font-size:13px">${dec(EL[e].x)}</span></button>`; }).join('')).join('');
    $('tb').querySelectorAll('button').forEach(b => b.onclick = () => { if (s.length == 2) s = []; s.push(b.dataset.e); f(); });
    if (s.length < 2) $('nt').innerHTML = s.length ? `${EL[s[0]].n}: ${dec(EL[s[0]].x)}. Agora toque no segundo elemento (pode ser o mesmo).` : 'Toque em dois elementos. A cor mais forte indica o puxão maior.';
    else { const [a, b] = s, d = DX(a, b), g = EL[a].x > EL[b].x ? a : b; $('nt').innerHTML = `Δ entre ${a} e ${b} = <b>${dec(d)}</b>: ${tipoLig(a, b)}. ` + (d ? `Quem puxa mais: <b>${EL[g].n}</b>.` : 'Os dois puxam igual.'); }
  }; f();
};
QW.nuvem = function (el) {
  const A = ['H', 'Na', 'K', 'Mg', 'Al', 'C', 'N', 'O', 'F', 'Cl'], B = ['H', 'C', 'N', 'O', 'F', 'Cl', 'Br']; let a = 0, b = 0;
  el.innerHTML = '<p style="margin:0 0 4px"><b>Átomo da esquerda</b></p>' + chipsQ('ca', A, 0) + '<p style="margin:8px 0 4px"><b>Átomo da direita</b></p>' + chipsQ('cb', B, 0) + '<div class="fig" id="fg"></div><div class="nota" id="nt"></div>';
  const f = () => {
    const x = A[a], y = B[b], d = EL[y].x - EL[x].x, D0 = DX(x, y), ion = tipoLig(x, y).startsWith('pred'), s = Math.sign(d) * Math.min(1, D0 / 3.2); let g = '';
    if (ion) g += C(245, 80, 66, 'rgba(36,87,214,.25)'); else g += `<ellipse cx="${180 + 34 * s}" cy="80" rx="${122 - 14 * Math.abs(s)}" ry="58" fill="rgba(36,87,214,.16)"/>` + C(180 + 65 * Math.sign(s), 80, s ? 36 + 26 * Math.abs(s) : 0, 'rgba(36,87,214,.22)');
    const X1 = ion ? 85 : 115; g += C(X1, 80, 24, EL[x].c) + T(X1, 85, x + (ion ? ['', '⁺', '²⁺', '³⁺'][EL[x].v] : ''), { c: escuro(x), w: 700, fs: 15 }) + C(245, 80, 28, EL[y].c) + T(245, 85, y + (ion ? ['', '⁻', '²⁻', '³⁻'][8 - EL[y].v] : ''), { c: escuro(y), w: 700, fs: 15 });
    const m = 180 + (ion ? 42 : 40 * s); g += C(m - 6, 80, 5, '#F7821F', '#fff', 1) + C(m + 6, 80, 5, '#F7821F', '#fff', 1); if (!ion && D0) g += T(X1, 32, d > 0 ? 'δ+' : 'δ−', { fs: 20, w: 700, c: d > 0 ? '#DC2626' : '#2457D6' }) + T(245, 32, d > 0 ? 'δ−' : 'δ+', { fs: 20, w: 700, c: d > 0 ? '#2457D6' : '#DC2626' });
    const px = 30 + Math.min(D0, 3.4) / 3.4 * 300; g += `<rect x="30" y="164" width="300" height="12" rx="6" fill="#FDE9D8"/><rect x="30" y="164" width="${1.7 / 3.4 * 300}" height="12" rx="6" fill="#BFDBFE"/>` + C(px, 170, 8, '#0E2354') + T(180, 196, '1,7', { fs: 12, c: '#B91C1C' }) + T(30, 196, '0', { fs: 12 }) + T(330, 196, '3,4', { fs: 12 }); $('fg').innerHTML = SVG(360, 204, g);
    $('nt').innerHTML = `Δ = <b>${dec(D0)}</b>: ${tipoLig(x, y)}. Caráter iônico estimado: <b>${Math.round(100 * (1 - Math.exp(-D0 * D0 / 4)))}%</b>.` + (D0 > 1.7 && !ion ? ' O Δ passa de 1,7, mas são dois ametais: formam-se moléculas.' : '');
  }; chipsOn('ca', v => { a = v; f(); }); chipsOn('cb', v => { b = v; f(); }); f();
};
// ---------- laboratório ----------
QW.lab = function (el) {
  let i = 0, ord = shuffle(AMOSTRAS.map((_, k) => k)), s = -1, fim = false, ac = 0, tt = 0, v = {}; const N = ['⚡ Corrente', '💧 Água ou fusão', '🔥 Calor', '🔨 Martelo'];
  el.innerHTML = '<div class="placar" id="pl">Acertos: 0 de 0</div><div class="dq" id="dq"></div><div class="row" id="ts">' + N.map((t, k) => `<button type="button" class="alt" data-t="${k}">${t}</button>`).join('') + '</div><div class="fig" id="fg"></div><p style="margin:10px 0 4px"><b>Que tipo de sólido é?</b></p>' + chipsQ('op', TIPOS, -1) + '<div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">OK</button><button class="alt" id="nv" type="button">Outra amostra</button></div><div id="dm"></div>';
  const A = () => AMOSTRAS[ord[i % ord.length]];
  const f = () => { const a = A(), r = [`conduz sólida: ${a.s}`, a.a, a.f, a.m]; $('dq').textContent = `Amostra ${i + 1}`; $('fg').innerHTML = SVG(360, 176, N.map((t, k) => `<rect x="10" y="${8 + k * 41}" width="340" height="35" rx="9" fill="${v[k] ? '#EEF3FF' : '#F5F7FB'}"/>` + T(24, 30 + k * 41, t, { a: 'start', fs: 13 }) + T(338, 30 + k * 41, v[k] ? r[k] : '?', { a: 'end', fs: 12.5, w: v[k] ? 700 : 500, c: v[k] ? '#C2560C' : '#9AA8C7' })).join('')); };
  const nova = () => { s = -1; fim = false; v = {}; msg('dm', ''); document.querySelectorAll('#op button').forEach(b => b.className = ''); f(); };
  $('ts').querySelectorAll('button').forEach(b => b.onclick = () => { v[b.dataset.t] = 1; f(); }); chipsOn('op', k => { if (!fim) s = k; });
  $('ok').onclick = () => { if (fim) return; if (!Object.keys(v).length) return msg('dm', 'Faça pelo menos um teste antes.', 'info'); if (s < 0) return msg('dm', 'Escolha um tipo de sólido.', 'info'); const a = A(); fim = true; tt++; if (s == a.t) ac++; $('pl').textContent = `Acertos: ${ac} de ${tt}`; msg('dm', `${s == a.t ? 'Certo!' : 'Ainda não.'} É ${chem(a.n)}: ${TIPOS[a.t]}.`, s == a.t ? 'ok' : 'bad'); };
  $('nv').onclick = () => { i++; nova(); }; nova();
};
// ---------- estique a ligação ----------
QW.ligcc = function (el) {
  const L = [['C–C', 'C', 'C', 1, 348, 154], ['C=C', 'C', 'C', 2, 614, 134], ['C≡C', 'C', 'C', 3, 839, 120], ['H–H', 'H', 'H', 1, 436, 74], ['O=O', 'O', 'O', 2, 498, 121], ['N≡N', 'N', 'N', 3, 945, 110], ['O–O', 'O', 'O', 1, 146, 148]]; let k = 0;
  el.innerHTML = chipsQ('cl', L.map(l => l[0]), 0) + '<div class="fig" id="fg"></div>' + slQ('e', 'energia', 0, 1000, 0, 1) + '<div id="dm"></div>';
  const f = () => {
    const [n, a, b, o, E, p] = L[k], e = +$('e').value, q = e >= E; $('ev').textContent = e + ' kJ'; const d = q ? 210 : p * .82 * (1 + .45 * (e / E) ** 2), x1 = 190 - d / 2, x2 = 190 + d / 2; let g = '';
    if (!q) for (let i = 0; i < o; i++) { const y = 70 + (i - (o - 1) / 2) * 13; g += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#F7821F" stroke-width="${6 - 3 * e / E}"/>`; }
    g += C(x1, 70, 30, EL[a].c) + T(x1, 76, a, { c: escuro(a), fs: 18, w: 700 }) + C(x2, 70, 30, EL[b].c) + T(x2, 76, b, { c: escuro(b), fs: 18, w: 700 }) + T(190, 132, q ? 'ligação rompida' : `em repouso: ${p} pm`, { c: q ? '#B91C1C' : '#6B7280' }); $('fg').innerHTML = SVG(380, 146, g);
    msg('dm', q ? `Rompeu! Para 1 mol de ${n}, são necessários <b>${E} kJ</b>. Se os átomos se juntarem de novo, a mesma energia será liberada.` : e ? `Você já forneceu ${e} kJ para 1 mol de ligações. Os átomos se afastam, mas a ligação ainda segura.` : 'Aumente a energia e descubra quanto cada ligação aguenta.', q ? 'bad' : 'info');
  }; chipsOn('cl', v => { k = v; $('e').value = 0; f(); }); $('e').oninput = f; f();
};
// ---------- bateria ----------
QW.bateria = function (el) {
  let q = 1, m = 0, t = 0; el.innerHTML = chipsQ('cm', ['parada', 'usar', 'carregar'], 0) + '<div class="fig" id="fg"></div><div class="nota" id="nt"></div>'; chipsOn('cm', v => { m = v; nota(); });
  const nota = () => $('nt').innerHTML = ['A bateria está carregada: o lítio está guardado no grafite. Toque em <b>usar</b>.', '<b>Em uso:</b> cada lítio solta um elétron. O elétron vai <b>pelo fio</b> e liga o aparelho; o íon Li⁺ vai <b>por dentro</b> até o óxido.', '<b>Carregando:</b> o carregador força o caminho de volta. Elétrons e Li⁺ retornam ao grafite.'][m]; nota();
  (function f() {
    if (m) { t++; q = Math.max(0, Math.min(1, q + (m == 1 ? -.0016 : .0022))); if ((m == 1 && q == 0) || (m == 2 && q == 1)) { const fim = m; m = 0; document.querySelectorAll('#cm button').forEach((b, i) => b.classList.toggle('on', !i)); $('nt').innerHTML = fim == 1 ? 'Descarregou: o lítio está todo no óxido. Toque em <b>carregar</b>.' : 'Carga completa: o lítio voltou para o grafite.'; } }
    let g = `<rect x="30" y="80" width="340" height="140" rx="12" fill="#F5F7FB" stroke="#0E2354" stroke-width="2.5"/><rect x="44" y="94" width="92" height="112" rx="6" fill="#4B5563"/><rect x="264" y="94" width="92" height="112" rx="6" fill="#7FA6F8"/><line x1="200" y1="88" x2="200" y2="212" stroke="#9AA8C7" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M90 80 V36 H178 M222 36 H310 V80" fill="none" stroke="#0E2354" stroke-width="3"/><rect x="178" y="14" width="44" height="44" rx="8" fill="${m == 1 ? '#F7821F' : m == 2 ? '#15803D' : '#0E2354'}"/>` + T(200, 43, m == 2 ? '🔌' : '📱', { fs: 20 });
    for (let i = 0; i < 5; i++) g += `<line x1="50" y1="${108 + i * 21}" x2="130" y2="${108 + i * 21}" stroke="#9CA3AF" stroke-width="2"/><line x1="270" y1="${108 + i * 21}" x2="350" y2="${108 + i * 21}" stroke="#DCE7FF" stroke-width="2"/>`;
    const n = 12, na = Math.round(q * n), li = (x, y) => C(x, y, 8, EL.Li.c) + T(x, y + 3.5, 'Li⁺', { fs: 8, c: '#fff', w: 700 }); for (let i = 0; i < n; i++) { const a = i < na, j = a ? i : n - 1 - i; g += li((a ? 62 : 282) + j % 4 * 19, 118 + Math.floor(j / 4) * 31); }
    if (m) for (let i = 0; i < 4; i++) { let u = ((t * .008 + i / 4) % 1); const w = m == 1 ? u : 1 - u; g += li(140 + 120 * w, 112 + i * 26); let s = w * 308, x, y; if (s < 44) { x = 90; y = 80 - s; } else if (s < 264) { x = 90 + s - 44; y = 36; } else { x = 310; y = 36 + s - 264; } if (x < 176 || x > 224) g += C(x, y, 6, '#2457D6') + T(x, y + 4, '−', { fs: 11, c: '#fff', w: 700 }); }
    g += T(90, 238, 'grafite (−)', { fs: 12 }) + T(310, 238, 'óxido (+)', { fs: 12 }) + T(200, 238, `carga: ${Math.round(q * 100)}%`, { fs: 13, c: '#C2560C', w: 700 }); $('fg').innerHTML = SVG(400, 246, g); requestAnimationFrame(f);
  })();
};
// ---------- silício dopado ----------
QW.dopagem = function (el) {
  let k = 0, on = 0, t = 0; el.innerHTML = '<p style="margin:0 0 4px"><b>Átomo do meio</b></p>' + chipsQ('ca', ['silício', 'fósforo (5)', 'boro (3)'], 0) + '<div class="row" style="margin:8px 0"><button type="button" class="or" id="pi">Ligar a pilha</button></div><div class="fig" id="fg"></div><div class="nota" id="nt"></div>';
  const nota = () => $('nt').innerHTML = ['Todos os átomos fazem 4 ligações: não sobra elétron. ' + (on ? '<b>Quase não passa corrente.</b>' : 'Ligue a pilha para testar.'), 'O fósforo tem 5 elétrons: 4 ficam nas ligações e <b>1 sobra</b>. ' + (on ? '<b>O elétron solto anda até o polo positivo: passa corrente.</b>' : ''), 'O boro tem 3 elétrons: em uma ligação <b>falta 1</b>, a lacuna. ' + (on ? '<b>Um elétron vizinho pula para a lacuna, deixando outra atrás. A lacuna caminha para o polo negativo.</b>' : '')][k];
  chipsOn('ca', v => { k = v; t = 0; nota(); }); $('pi').onclick = () => { on = 1 - on; $('pi').textContent = on ? 'Desligar a pilha' : 'Ligar a pilha'; nota(); }; nota();
  (function f() {
    if (on) t++; const P = 58, X = i => 62 + i * P, Y = j => 34 + j * P; let g = '', lac = k == 2 ? (on ? 2 - Math.floor(t / 45) % 5 : 2) : -9; if (lac < 0 && k == 2) lac += 5;
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { if (i < 4) { const v = j == 1 && i == lac; g += C(X(i) + P / 2 - 6, Y(j), v ? 6 : 4, v ? '#fff' : '#2457D6', v ? '#F7821F' : 'none', 2.5) + C(X(i) + P / 2 + 6, Y(j), 4, '#2457D6'); } if (j < 2) g += C(X(i), Y(j) + P / 2 - 6, 4, '#2457D6') + C(X(i), Y(j) + P / 2 + 6, 4, '#2457D6'); const m = i == 2 && j == 1 && k, e = m ? ['', 'P', 'B'][k] : 'Si'; g += C(X(i), Y(j), 17, EL[e].c) + T(X(i), Y(j) + 5, e, { c: '#fff', fs: 14, w: 700 }); }
    if (k == 1) { const x = 208 + (on ? (t * 1.6) % 330 : 0), w = 30 + (x - 30) % 310; g += C(on ? w : 208, 122, 7, '#F7821F', '#fff', 2) + T(on ? w : 208, 126, '−', { fs: 12, c: '#fff', w: 700 }); }
    if (on) g += '<rect x="4" y="14" width="18" height="160" rx="4" fill="#0E2354"/><rect x="338" y="14" width="18" height="160" rx="4" fill="#DC2626"/>' + T(13, 100, '−', { c: '#fff', fs: 20 }) + T(347, 100, '+', { c: '#fff', fs: 20 }); $('fg').innerHTML = SVG(360, 186, g); requestAnimationFrame(f);
  })();
};
// ---------- cena genérica: controles (op = botões, bt = ação, senão deslizador) + desenho f(s) => {f:[w,h,svg], n:nota} ----------
function cena(el, c, f, anim) {
  const s = { t: 0 }, ch = c.filter(x => x.op), sl = c.filter(x => !x.op && !x.bt), bt = c.filter(x => x.bt); ch.concat(sl).forEach(x => s[x.id] = x.v || 0);
  el.innerHTML = ch.map(x => (x.r ? `<p style="margin:6px 0 4px"><b>${x.r}</b></p>` : '') + chipsQ('c_' + x.id, x.op, x.v || 0)).join('') + '<div class="fig" id="fg"></div>' + sl.map(x => slQ('c_' + x.id, x.r, x.a, x.b, x.v || 0, x.st || 1)).join('') +
    (bt.length ? '<div class="row" style="margin-top:8px">' + bt.map(x => `<button type="button" class="${x.c || 'or'}" id="b_${x.id}">${x.bt}</button>`).join('') + '</div>' : '') + '<div class="nota" id="nt"></div>';
  const go = () => { const r = f(s); $('fg').innerHTML = SVG(...r.f); if (r.n !== s._n) { $('nt').innerHTML = r.n; s._n = r.n; } };
  s._go = go;
  const rot = x => $('c_' + x.id + 'v').textContent = x.fmt ? x.fmt(s[x.id]) : fmt(s[x.id]) + (x.u ? ' ' + x.u : '');
  s.poe = (id, v) => { s[id] = v; const x = sl.find(q => q.id == id); if (x) { $('c_' + id).value = v; rot(x); } };
  ch.forEach(x => chipsOn('c_' + x.id, v => { s[x.id] = v; if (x.on) x.on(s); go(); }));
  sl.forEach(x => { rot(x); $('c_' + x.id).oninput = e => { s[x.id] = +e.target.value; rot(x); if (x.on) x.on(s); go(); }; });
  bt.forEach(x => $('b_' + x.id).onclick = () => { x.on(s); go(); }); go();
  if (anim) (function q() { s.t++; go(); requestAnimationFrame(q); })();
}
const R = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.r || 0}" fill="${f}" stroke="${o.s || 'none'}" stroke-width="${o.w || 1}"${o.op ? ` opacity="${o.op}"` : ''}/>`;
const Ln = (x1, y1, x2, y2, c = '#0E2354', w = 2, d = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const Pt = (pts, c = '#2457D6', w = 3, f = 'none') => `<polyline points="${pts.map(p => p.map(z => z.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const Bq = (x, y, w, h, nivel, cor, o = {}) => R(x + 2, y + h - nivel, w - 4, nivel - 2, cor, { op: o.op || .75, r: 4 }) + `<path d="M${x} ${y} V${y + h - 8} Q${x} ${y + h} ${x + 8} ${y + h} H${x + w - 8} Q${x + w} ${y + h} ${x + w} ${y + h - 8} V${y}" fill="none" stroke="#0E2354" stroke-width="2.5"/>`;
// partículas que se agitam numa caixa: P = lista {x,y,...}; est 0 sólido, 1 líquido, 2 gás
function agita(P, est, v, cx) {
  P.forEach((p, i) => {
    if (est == 0) { p.x += (p.hx - p.x) * .15 + (Math.random() - .5) * v; p.y += (p.hy - p.y) * .15 + (Math.random() - .5) * v; return; }
    if (p.a === undefined) p.a = Math.random() * 6.3; if (est == 1 && Math.random() < .06) p.a = Math.random() * 6.3; const k = est == 1 ? v * .35 : v; p.x += Math.cos(p.a) * k; p.y += Math.sin(p.a) * k;
    const top = est == 1 ? cx.nivel : cx.y0; if (p.x < cx.x0) { p.x = cx.x0; p.a = Math.PI - p.a; } if (p.x > cx.x1) { p.x = cx.x1; p.a = Math.PI - p.a; } if (p.y < top) { p.y += Math.min(3, top - p.y); p.a = -p.a; } if (p.y > cx.y1) { p.y = cx.y1; p.a = -p.a; }
    if (est == 1) P.forEach((q, j) => { if (j <= i) return; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, m = cx.d || 17; if (d < m) { const e = (m - d) / 2 / d; p.x -= dx * e; p.y -= dy * e; q.x += dx * e; q.y += dy * e; } });
  });
}
// ---------- classifique (cartões) ----------
QW.classifica = function (el, p) {
  const L = shuffle(p.itens); let i = 0, s = -1, fim = false, ac = 0, tt = 0;
  el.innerHTML = '<div class="placar" id="pl">Acertos: 0 de 0</div><div class="fig" style="padding:18px 10px;text-align:center"><div class="dq" id="dq" style="margin:0"></div></div>' + chipsQ('op', p.cats, -1) + '<div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">OK</button><button class="alt" id="nv" type="button">Próximo</button></div><div id="dm"></div>';
  const nova = () => { s = -1; fim = false; $('dq').innerHTML = L[i % L.length][0]; msg('dm', ''); document.querySelectorAll('#op button').forEach(b => b.className = ''); };
  chipsOn('op', k => { if (!fim) s = k; }); $('nv').onclick = () => { i++; nova(); };
  $('ok').onclick = () => { if (fim) return; if (s < 0) return msg('dm', 'Escolha uma opção e toque em OK.', 'info'); const a = L[i % L.length]; fim = true; tt++; if (s == a[1]) ac++; $('pl').textContent = `Acertos: ${ac} de ${tt}`; msg('dm', `${s == a[1] ? 'Certo!' : 'Ainda não.'} <b>${p.cats[a[1]]}</b>: ${a[2]}`, s == a[1] ? 'ok' : 'bad'); }; nova();
};

// ---------- fórmulas: contagem de átomos, massas e bolinhas (Q09 em diante)
function cont(f) { // conta os átomos de uma fórmula, com um nível de parênteses
  const r = {}, soma = (s, k) => { for (const m of s.matchAll(/([A-Z][a-z]?)(\d*)/g)) r[m[1]] = (r[m[1]] || 0) + (+m[2] || 1) * k; };
  soma(f.replace(/\(([^)]+)\)(\d*)/g, (_, g, n) => { soma(g, +n || 1); return ' '; }), 1);
  return Object.fromEntries([...new Set(f.match(/[A-Z][a-z]?/g))].map(e => [e, r[e]]));
}
const CORE = { Si: '#64748B', Pb: '#4B5563', Au: '#E0A800', H: '#F4F6FB', O: '#E0483E', C: '#3B3F46', N: '#2457D6', S: '#F2D230', P: '#D97706', Ca: '#7BAF7B', Al: '#9AA8C7', Fe: '#B45309', Na: '#7A4BB5', K: '#7A4BB5', Mg: '#15803D', Cr: '#0E9488', Cl: '#22A35A', Cu: '#C2703D', Zn: '#6B7280', Ag: '#C3CAD6', Mn: '#A21CAF', Br: '#8A3B2E', I: '#5B21B6' };
const uni = s => String(s).replace(/([A-Za-z)])(\d+)/g, (_, a, d) => a + d.replace(/\d/g, x => '₀₁₂₃₄₅₆₇₈₉'[x]));
const bola = (x, y, e, r = 10) => C(x, y, r, CORE[e], '#0E2354') + T(x, y + r * .36, e, { fs: r * .95, c: 'H S Al Ag'.split(' ').includes(e) ? '#0E2354' : '#fff' });
const seta = (a, b, c, d) => Ln(a, b, c, d, '#F7821F', 4) + `<polygon points="${c + 8},${d} ${c - 4},${d - 7} ${c - 4},${d + 7}" fill="#F7821F"/>`;
const MAT = { H: 1, C: 12, N: 14, O: 16, F: 19, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Mn: 55, Fe: 56, Cu: 63.5, Zn: 65, Br: 80, Ag: 108, I: 127, Ba: 137, Au: 197, Pb: 207 };
const mform = f => { const c = cont(f); return Object.keys(c).reduce((a, e) => a + c[e] * MAT[e], 0); };
