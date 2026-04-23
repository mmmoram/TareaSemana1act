// Ejercicio 1 [cite: 10-16]
export const ej1 = () => {
  const calcular = (p: number, d: number) => p - (p * d / 100);
  return `Precio original: $80.00 Precio final: $${calcular(80, 10).toFixed(2)}\n` +
         `Precio original: $150.00 Precio final: $${calcular(150, 25).toFixed(2)}`;
};

// Ejercicio 2 [cite: 17-25]
export const ej2 = () => {
  const notas = [8, 7, 9, 6, 10, 8, 7, 9, 5, 8];
  const suma = notas.reduce((a, b) => a + b, 0);
  const promedio = (suma / notas.length).toFixed(2);
  return `Suma: ${suma}\nPromedio: ${promedio}`;
};

// Ejercicio 3 [cite: 26-31]
export const ej3 = () => {
  const precios = [10, 25, 40, 15, 60, 30, 5, 80, 20, 50];
  const convertidos = precios.map(p => (p * 0.93).toFixed(2));
  return `Originales: ${precios.join(', ')}\nConvertidos: ${convertidos.join(', ')}`;
};

// Ejercicio 4 [cite: 32-42]
export const ej4 = () => {
  const estudiantes = [
    {nombre: "Carlos", calificacion: 9}, {nombre: "María", calificacion: 7},
    {nombre: "Luis", calificacion: 8}, {nombre: "Ana", calificacion: 10},
    {nombre: "Pedro", calificacion: 6}
  ];
  const prom = estudiantes.reduce((acc, est) => acc + est.calificacion, 0) / estudiantes.length;
  return `Promedio: ${prom}\nEstado: ${prom >= 7 ? 'Aprobado' : 'Refuerzo'}`;
};

// Ejercicio 5 [cite: 43-48]
export const ej5 = () => {
  const precios = [5, 120, 35, 200, 18, 75, 9, 140, 55, 300];
  const filtrados = precios.filter(p => p < 100);
  return `Productos bajo $100: ${filtrados.length}\nValores: ${filtrados.join(', ')}`;
};

// Ejercicio 6 [cite: 49-53]
export const ej6 = (prod: string) => {
  const catalogo = ["Audífonos", "Cargador", "Funda", "Teclado", "Mouse", "Monitor"];
  return catalogo.includes(prod) ? `${prod} existe` : `${prod} no existe`;
};

// Ejercicio 7 [cite: 54-58]
export const ej7 = () => {
  interface Dispositivo { nombre: string; precio: number; disponible: boolean; }
  const dispositivos: Dispositivo[] = [
    {nombre: "PC", precio: 1000, disponible: true}, {nombre: "Mouse", precio: 20, disponible: false},
    {nombre: "Teclado", precio: 50, disponible: true}, {nombre: "Monitor", precio: 200, disponible: true}
  ];
  return dispositivos.filter(d => d.disponible).map(d => `${d.nombre}: $${d.precio}`).join('\n');
};

// Ejercicio 8 [cite: 59-68]
export const ej8 = (n: string, p?: number, c?: string) => {
  return `Producto: ${n}${p ? `\nPrecio: $${p}` : ''}${c ? `\nCat: ${c}` : ''}`;
};

// Ejercicio 9 [cite: 69-79]
export const ej9 = () => {
  const edades = [17, 23, 15, 30, 25, 19, 28, 16, 22, 35, 18, 29];
  const mayores = edades.filter(e => e >= 18).length;
  return `Total: ${edades.length}\nMayores: ${mayores}\nMenores: ${edades.length - mayores}`;
};

// Ejercicio 10 [cite: 80-99]
export const ej10 = () => {
  const productos = [{nombre: "Audífonos", precio: 45}, {nombre: "Laptop", precio: 1200}, {nombre: "Cargador", precio: 15}];
  const ordenados = [...productos].sort((a, b) => a.precio - b.precio);
  return ordenados.map(p => `${p.nombre}: $${p.precio}`).join('\n');
};