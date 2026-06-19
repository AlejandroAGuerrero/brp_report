# 📊 Guía de Queries para Reporte Ejecutivo - Tiempos de Procesamiento

## 🎯 Resumen

Esta guía te ayudará a seleccionar el query correcto según lo que necesites mostrar en tu reporte ejecutivo sobre los tiempos de procesamiento de los 150 libros (id_libro entre 1 y 150).

---

## 📋 Queries Recomendados por Propósito

### 1. **Gráfica del Tiempo por Libro** 📈
**Usa: QUERY 2**
```sql
SELECT id_libro, titulo, tiempo_proceso, total_paginas, fecha_procesamiento
FROM libros
WHERE id_libro BETWEEN 1 AND 150 AND estado_procesamiento = 'completado'
ORDER BY id_libro ASC;
```
**¿Por qué?** Incluye solo los campos necesarios para crear una gráfica de barras o línea mostrando el tiempo de cada libro.

---

### 2. **Tiempo Total de Procesamiento** ⏱️
**Usa: QUERY 3**
```sql
SELECT 
    COUNT(*) AS total_libros,
    SUM(tiempo_proceso) AS tiempo_total_segundos,
    SUM(tiempo_proceso) / 60 AS tiempo_total_minutos,
    SUM(tiempo_proceso) / 3600 AS tiempo_total_horas,
    ...
```
**¿Por qué?** Te da el tiempo total en diferentes unidades (segundos, minutos, horas) y estadísticas agregadas útiles para el resumen ejecutivo.

---

### 3. **Comparación con Arquitectura Anterior** 🔄
**Usa: QUERY 12 y QUERY 13**

- **QUERY 12**: Comparación libro por libro (detallada)
- **QUERY 13**: Resumen agregado de la comparación

**Nota:** Necesitarás tener los datos de la arquitectura anterior en una tabla llamada `libros_arquitectura_anterior` o ajustar el nombre según tu caso.

---

### 4. **Identificar Libros con Problemas** ⚠️
**Usa: QUERY 4 o QUERY 10**
- **QUERY 4**: Todos los libros ordenados por tiempo (descendente)
- **QUERY 10**: Top 10 más lentos

**¿Por qué?** Te ayuda a identificar qué libros tomaron más tiempo y pueden requerir optimización.

---

### 5. **Análisis de Eficiencia** 📊
**Usa: QUERY 6 o QUERY 15**
- **QUERY 6**: Tiempo promedio por página de cada libro
- **QUERY 15**: Análisis por categorías de tamaño

**¿Por qué?** Te permite comparar la eficiencia entre libros de diferentes tamaños.

---

### 6. **Distribución de Tiempos** 📉
**Usa: QUERY 5**
```sql
-- Agrupa los libros en rangos de tiempo (0-5 min, 5-10 min, etc.)
```
**¿Por qué?** Útil para crear gráficas de distribución o histogramas que muestren cómo se distribuyen los tiempos.

---

### 7. **Exportar Datos para Análisis Externo** 💾
**Usa: QUERY 14**
```sql
-- Formato limpio para exportar a Excel/CSV
```
**¿Por qué?** Formato optimizado para exportar y trabajar en herramientas externas como Excel o Python.

---

## 🎨 Recomendaciones para el Reporte Ejecutivo

### Estructura Sugerida:

1. **Resumen Ejecutivo** (Usa QUERY 3)
   - Tiempo total de procesamiento
   - Tiempo promedio por libro
   - Total de libros procesados

2. **Gráfica Principal** (Usa QUERY 2)
   - Gráfica de barras o línea mostrando tiempo de cada libro
   - Eje X: id_libro o título
   - Eje Y: tiempo_proceso (en minutos o segundos)

3. **Comparación con Arquitectura Anterior** (Usa QUERY 12 y 13)
   - Tabla comparativa libro por libro
   - Gráfica de mejora/empeoramiento
   - Porcentaje de mejora promedio

4. **Análisis de Eficiencia** (Usa QUERY 6)
   - Tiempo promedio por página
   - Identificar outliers (libros muy rápidos o muy lentos)

5. **Distribución** (Usa QUERY 5)
   - Gráfica de distribución por rangos de tiempo
   - Mostrar en qué rango cae la mayoría de los libros

---

## ⚙️ Ajustes Necesarios

Antes de ejecutar los queries, asegúrate de:

1. ✅ **Nombre de la tabla**: Verifica que la tabla se llame `libros`. Si tiene otro nombre, reemplázalo en todos los queries.

2. ✅ **Campo de estado**: Verifica el valor exacto del campo `estado_procesamiento`. Puede ser:
   - `'completado'`
   - `'completo'`
   - `'finalizado'`
   - `'procesado'`
   - O cualquier otro valor que uses en tu BD

3. ✅ **Motor de Base de Datos**: Los queries están optimizados para MySQL/MariaDB. Si usas otro motor:
   - **PostgreSQL**: Cambia `DATE_FORMAT` por `TO_CHAR`
   - **SQL Server**: Cambia `DATE_FORMAT` por `FORMAT`
   - **SQLite**: Ajusta las funciones de fecha según corresponda

4. ✅ **Comparación con Arquitectura Anterior**: 
   - Si tienes los datos en otra tabla, ajusta el nombre en los queries 12 y 13
   - Si tienes los datos en CSV/Excel, primero impórtalos a una tabla temporal
   - Si los datos están en la misma tabla con un campo de versión, ajusta el JOIN

---

## 📊 Tipos de Gráficas Recomendadas

1. **Gráfica de Barras**: Tiempo por libro (QUERY 2)
2. **Gráfica de Línea**: Tendencias temporales (QUERY 8)
3. **Gráfica de Pastel**: Distribución por rangos (QUERY 5)
4. **Gráfica Comparativa**: Nueva vs. Arquitectura Anterior (QUERY 12)
5. **Histograma**: Distribución de tiempos (QUERY 5)
6. **Scatter Plot**: Tiempo vs. Número de páginas (QUERY 2)

---

## 💡 Tips Adicionales

- **Para visualización**: Usa herramientas como Chart.js, Recharts, o cualquier librería de gráficas en React
- **Para exportación**: El QUERY 14 está optimizado para exportar a CSV/Excel
- **Para análisis profundo**: Combina múltiples queries para obtener insights más detallados
- **Para presentación ejecutiva**: Enfócate en QUERY 3 (resumen) y QUERY 12/13 (comparación)

---

## 🚀 Próximos Pasos

1. Ejecuta los queries en tu base de datos
2. Verifica que los resultados sean correctos
3. Exporta los datos necesarios (QUERY 14)
4. Crea las visualizaciones en tu componente React
5. Compara con los datos de la arquitectura anterior

---

**¿Necesitas ayuda con algún query específico?** Revisa los comentarios dentro del archivo SQL para más detalles.

