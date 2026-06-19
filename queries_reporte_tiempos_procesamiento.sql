-- =====================================================
-- QUERIES PARA REPORTE EJECUTIVO: TIEMPOS DE PROCESAMIENTO
-- Libros con id_libro entre 1 y 150
-- =====================================================

-- =====================================================
-- QUERY 1: Datos básicos de los 150 libros
-- Obtiene todos los campos necesarios para el análisis
-- =====================================================
SELECT 
    id_libro,
    titulo,
    autor,
    genero,
    anlo_edicion AS año_edicion,
    mes_edicion,
    fecha_procesamiento,
    tiempo_proceso,
    total_paginas,
    estado_procesamiento,
    digest,
    ruta_portada,
    ruta_pdf
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
ORDER BY id_libro ASC;

-- =====================================================
-- QUERY 2: Tiempo de procesamiento por libro (para gráfica)
-- Incluye solo los campos necesarios para visualización
-- =====================================================
SELECT 
    id_libro,
    titulo,
    tiempo_proceso,
    total_paginas,
    fecha_procesamiento
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
ORDER BY id_libro ASC;

-- =====================================================
-- QUERY 3: Estadísticas agregadas del tiempo total
-- Calcula el tiempo total, promedio, mínimo y máximo
-- =====================================================
SELECT 
    COUNT(*) AS total_libros,
    SUM(tiempo_proceso) AS tiempo_total_segundos,
    SUM(tiempo_proceso) / 60 AS tiempo_total_minutos,
    SUM(tiempo_proceso) / 3600 AS tiempo_total_horas,
    AVG(tiempo_proceso) AS tiempo_promedio_segundos,
    AVG(tiempo_proceso) / 60 AS tiempo_promedio_minutos,
    MIN(tiempo_proceso) AS tiempo_minimo_segundos,
    MAX(tiempo_proceso) AS tiempo_maximo_segundos,
    SUM(total_paginas) AS total_paginas_procesadas,
    AVG(tiempo_proceso / total_paginas) AS tiempo_promedio_por_pagina
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado';

-- =====================================================
-- QUERY 4: Tiempo de procesamiento ordenado (para identificar outliers)
-- Útil para identificar libros con tiempos anómalos
-- =====================================================
SELECT 
    id_libro,
    titulo,
    tiempo_proceso,
    total_paginas,
    ROUND(tiempo_proceso / total_paginas, 2) AS tiempo_por_pagina,
    fecha_procesamiento
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
ORDER BY tiempo_proceso DESC;

-- =====================================================
-- QUERY 5: Distribución de tiempos por rangos
-- Útil para análisis estadístico y comparación
-- =====================================================
SELECT 
    CASE 
        WHEN tiempo_proceso < 300 THEN '0-5 minutos'
        WHEN tiempo_proceso < 600 THEN '5-10 minutos'
        WHEN tiempo_proceso < 900 THEN '10-15 minutos'
        WHEN tiempo_proceso < 1200 THEN '15-20 minutos'
        WHEN tiempo_proceso < 1800 THEN '20-30 minutos'
        ELSE 'Más de 30 minutos'
    END AS rango_tiempo,
    COUNT(*) AS cantidad_libros,
    AVG(tiempo_proceso) AS tiempo_promedio_segundos,
    SUM(tiempo_proceso) AS tiempo_total_rango
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
GROUP BY 
    CASE 
        WHEN tiempo_proceso < 300 THEN '0-5 minutos'
        WHEN tiempo_proceso < 600 THEN '5-10 minutos'
        WHEN tiempo_proceso < 900 THEN '10-15 minutos'
        WHEN tiempo_proceso < 1200 THEN '15-20 minutos'
        WHEN tiempo_proceso < 1800 THEN '20-30 minutos'
        ELSE 'Más de 30 minutos'
    END
ORDER BY MIN(tiempo_proceso);

-- =====================================================
-- QUERY 6: Tiempo promedio por página (eficiencia)
-- Útil para comparar eficiencia entre libros
-- =====================================================
SELECT 
    id_libro,
    titulo,
    total_paginas,
    tiempo_proceso,
    ROUND(tiempo_proceso / total_paginas, 2) AS segundos_por_pagina,
    ROUND((tiempo_proceso / total_paginas) * 60, 2) AS minutos_por_pagina
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
    AND total_paginas > 0
ORDER BY tiempo_proceso / total_paginas DESC;

-- =====================================================
-- QUERY 7: Resumen por género (si aplica)
-- Análisis de tiempos por tipo de contenido
-- =====================================================
SELECT 
    genero,
    COUNT(*) AS cantidad_libros,
    AVG(tiempo_proceso) AS tiempo_promedio_segundos,
    SUM(tiempo_proceso) AS tiempo_total_segundos,
    AVG(total_paginas) AS promedio_paginas,
    AVG(tiempo_proceso / total_paginas) AS tiempo_promedio_por_pagina
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
    AND genero IS NOT NULL
GROUP BY genero
ORDER BY tiempo_promedio_segundos DESC;

-- =====================================================
-- QUERY 8: Procesamiento por fecha (análisis temporal)
-- Útil para identificar tendencias temporales
-- =====================================================
SELECT 
    DATE(fecha_procesamiento) AS fecha,
    COUNT(*) AS libros_procesados,
    SUM(tiempo_proceso) AS tiempo_total_segundos,
    AVG(tiempo_proceso) AS tiempo_promedio_segundos,
    MIN(tiempo_proceso) AS tiempo_minimo,
    MAX(tiempo_proceso) AS tiempo_maximo
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
GROUP BY DATE(fecha_procesamiento)
ORDER BY fecha ASC;

-- =====================================================
-- QUERY 9: Top 10 libros más rápidos de procesar
-- Para identificar casos de éxito
-- =====================================================
SELECT 
    id_libro,
    titulo,
    tiempo_proceso,
    total_paginas,
    ROUND(tiempo_proceso / total_paginas, 2) AS segundos_por_pagina,
    fecha_procesamiento
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
ORDER BY tiempo_proceso ASC
LIMIT 10;

-- =====================================================
-- QUERY 10: Top 10 libros más lentos de procesar
-- Para identificar casos que requieren optimización
-- =====================================================
SELECT 
    id_libro,
    titulo,
    tiempo_proceso,
    total_paginas,
    ROUND(tiempo_proceso / total_paginas, 2) AS segundos_por_pagina,
    fecha_procesamiento
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
ORDER BY tiempo_proceso DESC
LIMIT 10;

-- =====================================================
-- QUERY 11: Datos para comparación con arquitectura anterior
-- Formato optimizado para exportar y comparar
-- INCLUYE DIGEST para hacer match con arquitectura anterior
-- =====================================================
SELECT 
    id_libro,
    digest,
    titulo,
    tiempo_proceso AS tiempo_proceso_nueva_arquitectura,
    total_paginas,
    fecha_procesamiento,
    ROUND(tiempo_proceso / total_paginas, 2) AS tiempo_por_pagina
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
    AND digest IS NOT NULL
ORDER BY digest ASC;

-- =====================================================
-- QUERY 12: Comparación directa con arquitectura anterior
-- MATCH POR DIGEST (no por id_libro)
-- (Asumiendo que tienes una tabla "libros_arquitectura_anterior")
-- Ajusta el nombre de la tabla según tu caso
-- =====================================================
SELECT 
    n.id_libro AS id_libro_nueva,
    a.id_libro AS id_libro_antigua,
    n.digest,
    n.titulo AS titulo_nueva,
    a.titulo AS titulo_antigua,
    n.tiempo_proceso AS tiempo_nueva_arquitectura,
    a.tiempo_proceso AS tiempo_arquitectura_anterior,
    ROUND(n.tiempo_proceso - a.tiempo_proceso, 2) AS diferencia_segundos,
    ROUND(((a.tiempo_proceso - n.tiempo_proceso) / a.tiempo_proceso) * 100, 2) AS porcentaje_mejora,
    n.total_paginas AS total_paginas_nueva,
    a.total_paginas AS total_paginas_antigua,
    CASE 
        WHEN n.tiempo_proceso < a.tiempo_proceso THEN 'Mejoró'
        WHEN n.tiempo_proceso > a.tiempo_proceso THEN 'Empeoró'
        ELSE 'Igual'
    END AS resultado_comparacion
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
ORDER BY ABS(n.tiempo_proceso - a.tiempo_proceso) DESC;

-- =====================================================
-- QUERY 13: Resumen de comparación con arquitectura anterior
-- Estadísticas agregadas de la mejora/empeoramiento
-- MATCH POR DIGEST (no por id_libro)
-- =====================================================
SELECT 
    COUNT(*) AS total_libros_comparados,
    SUM(CASE WHEN n.tiempo_proceso < a.tiempo_proceso THEN 1 ELSE 0 END) AS libros_mejorados,
    SUM(CASE WHEN n.tiempo_proceso > a.tiempo_proceso THEN 1 ELSE 0 END) AS libros_empeorados,
    SUM(CASE WHEN n.tiempo_proceso = a.tiempo_proceso THEN 1 ELSE 0 END) AS libros_iguales,
    ROUND((SUM(CASE WHEN n.tiempo_proceso < a.tiempo_proceso THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2) AS porcentaje_libros_mejorados,
    ROUND((SUM(CASE WHEN n.tiempo_proceso > a.tiempo_proceso THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2) AS porcentaje_libros_empeorados,
    ROUND(AVG(n.tiempo_proceso), 2) AS tiempo_promedio_nueva,
    ROUND(AVG(n.tiempo_proceso) / 60, 2) AS tiempo_promedio_nueva_minutos,
    ROUND(AVG(a.tiempo_proceso), 2) AS tiempo_promedio_anterior,
    ROUND(AVG(a.tiempo_proceso) / 60, 2) AS tiempo_promedio_anterior_minutos,
    ROUND(AVG(a.tiempo_proceso - n.tiempo_proceso), 2) AS diferencia_promedio_segundos,
    ROUND(AVG(a.tiempo_proceso - n.tiempo_proceso) / 60, 2) AS diferencia_promedio_minutos,
    ROUND(AVG(((a.tiempo_proceso - n.tiempo_proceso) / a.tiempo_proceso) * 100), 2) AS porcentaje_mejora_promedio,
    ROUND(SUM(n.tiempo_proceso), 2) AS tiempo_total_nueva,
    ROUND(SUM(n.tiempo_proceso) / 3600, 2) AS tiempo_total_nueva_horas,
    ROUND(SUM(a.tiempo_proceso), 2) AS tiempo_total_anterior,
    ROUND(SUM(a.tiempo_proceso) / 3600, 2) AS tiempo_total_anterior_horas,
    ROUND(SUM(a.tiempo_proceso) - SUM(n.tiempo_proceso), 2) AS tiempo_ahorrado_segundos,
    ROUND((SUM(a.tiempo_proceso) - SUM(n.tiempo_proceso)) / 60, 2) AS tiempo_ahorrado_minutos,
    ROUND((SUM(a.tiempo_proceso) - SUM(n.tiempo_proceso)) / 3600, 2) AS tiempo_ahorrado_horas
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL;

-- =====================================================
-- QUERY 14: Exportación para análisis en Excel/CSV
-- Formato limpio para comparación externa
-- INCLUYE DIGEST para hacer match con arquitectura anterior
-- =====================================================
SELECT 
    id_libro,
    digest,
    titulo,
    tiempo_proceso,
    total_paginas,
    ROUND(tiempo_proceso / total_paginas, 2) AS tiempo_por_pagina,
    DATE_FORMAT(fecha_procesamiento, '%Y-%m-%d %H:%i:%s') AS fecha_procesamiento_formateada
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
    AND digest IS NOT NULL
ORDER BY digest ASC;

-- =====================================================
-- QUERY 14B: Comparación completa con digest (para exportar)
-- Incluye datos de ambas arquitecturas en un solo resultado
-- =====================================================
SELECT 
    n.digest,
    n.id_libro AS id_libro_nueva,
    a.id_libro AS id_libro_antigua,
    n.titulo AS titulo_nueva,
    a.titulo AS titulo_antigua,
    n.tiempo_proceso AS tiempo_nueva,
    a.tiempo_proceso AS tiempo_antigua,
    ROUND(n.tiempo_proceso - a.tiempo_proceso, 2) AS diferencia_segundos,
    ROUND(((a.tiempo_proceso - n.tiempo_proceso) / a.tiempo_proceso) * 100, 2) AS porcentaje_mejora,
    n.total_paginas AS paginas_nueva,
    a.total_paginas AS paginas_antigua,
    ROUND(n.tiempo_proceso / NULLIF(n.total_paginas, 0), 2) AS tiempo_por_pagina_nueva,
    ROUND(a.tiempo_proceso / NULLIF(a.total_paginas, 0), 2) AS tiempo_por_pagina_antigua
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
ORDER BY n.digest ASC;

-- =====================================================
-- QUERY 15: Análisis de eficiencia (tiempo por página)
-- Compara eficiencia entre libros de diferentes tamaños
-- =====================================================
SELECT 
    CASE 
        WHEN total_paginas < 50 THEN 'Pequeño (<50 págs)'
        WHEN total_paginas < 100 THEN 'Mediano (50-100 págs)'
        WHEN total_paginas < 200 THEN 'Grande (100-200 págs)'
        ELSE 'Muy Grande (>200 págs)'
    END AS categoria_tamaño,
    COUNT(*) AS cantidad_libros,
    AVG(tiempo_proceso) AS tiempo_promedio_segundos,
    AVG(total_paginas) AS promedio_paginas,
    AVG(tiempo_proceso / total_paginas) AS tiempo_promedio_por_pagina
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado'
GROUP BY 
    CASE 
        WHEN total_paginas < 50 THEN 'Pequeño (<50 págs)'
        WHEN total_paginas < 100 THEN 'Mediano (50-100 págs)'
        WHEN total_paginas < 200 THEN 'Grande (100-200 págs)'
        ELSE 'Muy Grande (>200 págs)'
    END
ORDER BY AVG(tiempo_proceso / total_paginas);

-- =====================================================
-- NOTAS IMPORTANTES:
-- =====================================================
-- 1. Ajusta el nombre de la tabla "libros" si tu tabla tiene otro nombre
-- 2. Los tiempos están en segundos según la descripción de la imagen
-- 3. Asegúrate de que el campo "estado_procesamiento" tenga el valor exacto
--    que uses en tu BD (puede ser 'completado', 'completo', 'finalizado', etc.)
-- 4. IMPORTANTE: Los queries de comparación (12, 13, 14B) usan DIGEST para hacer match
--    entre las arquitecturas, NO id_libro, ya que los IDs pueden no coincidir.
--    Asegúrate de que ambas tablas tengan el campo "digest" poblado.
-- 5. Para la comparación con arquitectura anterior (Queries 12, 13, 14B):
--    - Si tienes los datos en otra tabla, ajusta "libros_arquitectura_anterior"
--    - Si tienes los datos en un archivo CSV/Excel, primero impórtalos a una tabla temporal
--    - Si los datos están en la misma tabla con un campo de versión/arquitectura, ajusta el JOIN
--    - El JOIN se hace por: n.digest = a.digest (no por id_libro)
-- 6. Los queries están optimizados para MySQL/MariaDB, ajusta según tu motor de BD
-- 7. Para PostgreSQL, cambia DATE_FORMAT por TO_CHAR
-- 8. Para SQL Server, cambia DATE_FORMAT por FORMAT
-- 9. Los queries que usan digest filtran con: AND digest IS NOT NULL
--    para asegurar que solo se comparen libros que tienen digest válido
-- =====================================================

