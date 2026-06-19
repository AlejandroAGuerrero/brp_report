-- =====================================================
-- QUERIES PRIORITARIOS PARA REPORTE EJECUTIVO
-- Tiempos de Procesamiento - Libros 1-150
-- =====================================================
-- Estos queries están optimizados para las métricas
-- más importantes del reporte ejecutivo
-- =====================================================

-- =====================================================
-- QUERY PRIORITARIO 1: RESUMEN EJECUTIVO
-- ⭐⭐⭐⭐⭐ MÁS IMPORTANTE
-- Muestra las métricas clave en un solo resultado
-- =====================================================
SELECT 
    COUNT(*) AS total_libros,
    SUM(tiempo_proceso) AS tiempo_total_segundos,
    ROUND(SUM(tiempo_proceso) / 60, 2) AS tiempo_total_minutos,
    ROUND(SUM(tiempo_proceso) / 3600, 2) AS tiempo_total_horas,
    ROUND(AVG(tiempo_proceso), 2) AS tiempo_promedio_segundos,
    ROUND(AVG(tiempo_proceso) / 60, 2) AS tiempo_promedio_minutos,
    ROUND(MIN(tiempo_proceso), 2) AS tiempo_minimo_segundos,
    ROUND(MAX(tiempo_proceso), 2) AS tiempo_maximo_segundos,
    SUM(total_paginas) AS total_paginas_procesadas,
    ROUND(AVG(total_paginas), 2) AS promedio_paginas_por_libro,
    ROUND(AVG(tiempo_proceso / NULLIF(total_paginas, 0)), 2) AS tiempo_promedio_por_pagina_segundos
FROM libros
WHERE id_libro BETWEEN 1 AND 150
    AND estado_procesamiento = 'completado';

-- =====================================================
-- QUERY PRIORITARIO 2: COMPARACIÓN CON ARQUITECTURA ANTERIOR
-- ⭐⭐⭐⭐⭐ MÁS IMPORTANTE
-- Resumen agregado de la comparación
-- =====================================================
SELECT 
    COUNT(*) AS total_libros_comparados,
    
    -- Libros que mejoraron/empeoraron
    SUM(CASE WHEN n.tiempo_proceso < a.tiempo_proceso THEN 1 ELSE 0 END) AS libros_mejorados,
    SUM(CASE WHEN n.tiempo_proceso > a.tiempo_proceso THEN 1 ELSE 0 END) AS libros_empeorados,
    SUM(CASE WHEN n.tiempo_proceso = a.tiempo_proceso THEN 1 ELSE 0 END) AS libros_iguales,
    
    -- Porcentajes
    ROUND((SUM(CASE WHEN n.tiempo_proceso < a.tiempo_proceso THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2) AS porcentaje_libros_mejorados,
    ROUND((SUM(CASE WHEN n.tiempo_proceso > a.tiempo_proceso THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2) AS porcentaje_libros_empeorados,
    
    -- Tiempos promedios
    ROUND(AVG(n.tiempo_proceso), 2) AS tiempo_promedio_nueva_segundos,
    ROUND(AVG(n.tiempo_proceso) / 60, 2) AS tiempo_promedio_nueva_minutos,
    ROUND(AVG(a.tiempo_proceso), 2) AS tiempo_promedio_anterior_segundos,
    ROUND(AVG(a.tiempo_proceso) / 60, 2) AS tiempo_promedio_anterior_minutos,
    
    -- Diferencias
    ROUND(AVG(a.tiempo_proceso - n.tiempo_proceso), 2) AS diferencia_promedio_segundos,
    ROUND(AVG(a.tiempo_proceso - n.tiempo_proceso) / 60, 2) AS diferencia_promedio_minutos,
    
    -- Porcentaje de mejora promedio (positivo = mejoró, negativo = empeoró)
    ROUND(AVG(((a.tiempo_proceso - n.tiempo_proceso) / a.tiempo_proceso) * 100), 2) AS porcentaje_mejora_promedio,
    
    -- Tiempos totales
    ROUND(SUM(n.tiempo_proceso), 2) AS tiempo_total_nueva_segundos,
    ROUND(SUM(n.tiempo_proceso) / 3600, 2) AS tiempo_total_nueva_horas,
    ROUND(SUM(a.tiempo_proceso), 2) AS tiempo_total_anterior_segundos,
    ROUND(SUM(a.tiempo_proceso) / 3600, 2) AS tiempo_total_anterior_horas,
    
    -- Tiempo ahorrado/ganado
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
-- QUERY PRIORITARIO 3: DATOS PARA GRÁFICA COMPARATIVA
-- ⭐⭐⭐⭐⭐ MÁS IMPORTANTE
-- Comparación libro por libro (para gráfica de barras)
-- =====================================================
SELECT 
    n.digest,
    n.id_libro AS id_libro_nueva,
    a.id_libro AS id_libro_antigua,
    LEFT(n.titulo, 50) AS titulo_corto,  -- Limita título para legibilidad
    n.tiempo_proceso AS tiempo_nueva_arquitectura_segundos,
    ROUND(n.tiempo_proceso / 60, 2) AS tiempo_nueva_arquitectura_minutos,
    a.tiempo_proceso AS tiempo_arquitectura_anterior_segundos,
    ROUND(a.tiempo_proceso / 60, 2) AS tiempo_arquitectura_anterior_minutos,
    ROUND(n.tiempo_proceso - a.tiempo_proceso, 2) AS diferencia_segundos,
    ROUND((n.tiempo_proceso - a.tiempo_proceso) / 60, 2) AS diferencia_minutos,
    ROUND(((a.tiempo_proceso - n.tiempo_proceso) / a.tiempo_proceso) * 100, 2) AS porcentaje_mejora,
    n.total_paginas,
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
ORDER BY n.digest ASC;

-- Versión limitada para gráfica (primeros 30 libros)
-- Descomenta si necesitas menos datos para la visualización
/*
SELECT 
    n.digest,
    n.id_libro AS id_libro_nueva,
    a.id_libro AS id_libro_antigua,
    LEFT(n.titulo, 30) AS titulo_corto,
    ROUND(n.tiempo_proceso / 60, 2) AS tiempo_nueva_minutos,
    ROUND(a.tiempo_proceso / 60, 2) AS tiempo_anterior_minutos
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
ORDER BY n.digest ASC
LIMIT 30;
*/

-- =====================================================
-- QUERY PRIORITARIO 4: DISTRIBUCIÓN DE TIEMPOS
-- ⭐⭐⭐⭐ IMPORTANTE
-- Muestra cómo se distribuyen los tiempos en rangos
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
    ROUND((COUNT(*) * 100.0 / (SELECT COUNT(*) FROM libros WHERE id_libro BETWEEN 1 AND 150 AND estado_procesamiento = 'completado')), 2) AS porcentaje_libros,
    ROUND(AVG(tiempo_proceso), 2) AS tiempo_promedio_segundos,
    ROUND(AVG(tiempo_proceso) / 60, 2) AS tiempo_promedio_minutos,
    ROUND(SUM(tiempo_proceso), 2) AS tiempo_total_rango_segundos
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
-- QUERY PRIORITARIO 5: EFICIENCIA (TIEMPO POR PÁGINA)
-- ⭐⭐⭐⭐ IMPORTANTE
-- Compara eficiencia normalizada por número de páginas
-- =====================================================
SELECT 
    n.digest,
    n.id_libro AS id_libro_nueva,
    a.id_libro AS id_libro_antigua,
    LEFT(n.titulo, 50) AS titulo_corto,
    n.total_paginas,
    ROUND(n.tiempo_proceso / NULLIF(n.total_paginas, 0), 2) AS segundos_por_pagina_nueva,
    ROUND(a.tiempo_proceso / NULLIF(a.total_paginas, 0), 2) AS segundos_por_pagina_anterior,
    ROUND((n.tiempo_proceso / NULLIF(n.total_paginas, 0)) - (a.tiempo_proceso / NULLIF(a.total_paginas, 0)), 2) AS diferencia_por_pagina_segundos,
    ROUND(((a.tiempo_proceso / NULLIF(a.total_paginas, 0)) - (n.tiempo_proceso / NULLIF(n.total_paginas, 0))) / (a.tiempo_proceso / NULLIF(a.total_paginas, 0)) * 100, 2) AS porcentaje_mejora_eficiencia,
    n.tiempo_proceso AS tiempo_total_nueva,
    a.tiempo_proceso AS tiempo_total_anterior
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
    AND n.total_paginas > 0
    AND a.total_paginas > 0
ORDER BY segundos_por_pagina_nueva ASC;

-- Resumen de eficiencia agregada
SELECT 
    ROUND(AVG(n.tiempo_proceso / NULLIF(n.total_paginas, 0)), 2) AS tiempo_promedio_por_pagina_nueva,
    ROUND(AVG(a.tiempo_proceso / NULLIF(a.total_paginas, 0)), 2) AS tiempo_promedio_por_pagina_anterior,
    ROUND(AVG((a.tiempo_proceso / NULLIF(a.total_paginas, 0)) - (n.tiempo_proceso / NULLIF(n.total_paginas, 0))), 2) AS mejora_promedio_por_pagina,
    ROUND(AVG(((a.tiempo_proceso / NULLIF(a.total_paginas, 0)) - (n.tiempo_proceso / NULLIF(n.total_paginas, 0))) / (a.tiempo_proceso / NULLIF(a.total_paginas, 0)) * 100), 2) AS porcentaje_mejora_eficiencia_promedio
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
    AND n.total_paginas > 0
    AND a.total_paginas > 0;

-- =====================================================
-- QUERY PRIORITARIO 6: TOP CASOS (MEJORES Y PEORES)
-- ⭐⭐⭐ COMPLEMENTARIO
-- Identifica casos extremos para análisis
-- =====================================================

-- Top 10 libros con mayor mejora
SELECT 
    n.digest,
    n.id_libro AS id_libro_nueva,
    a.id_libro AS id_libro_antigua,
    LEFT(n.titulo, 50) AS titulo_corto,
    n.tiempo_proceso AS tiempo_nueva,
    a.tiempo_proceso AS tiempo_anterior,
    ROUND(n.tiempo_proceso - a.tiempo_proceso, 2) AS diferencia_segundos,
    ROUND(((a.tiempo_proceso - n.tiempo_proceso) / a.tiempo_proceso) * 100, 2) AS porcentaje_mejora,
    n.total_paginas
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
    AND n.tiempo_proceso < a.tiempo_proceso
ORDER BY (a.tiempo_proceso - n.tiempo_proceso) DESC
LIMIT 10;

-- Top 10 libros con mayor empeoramiento
SELECT 
    n.digest,
    n.id_libro AS id_libro_nueva,
    a.id_libro AS id_libro_antigua,
    LEFT(n.titulo, 50) AS titulo_corto,
    n.tiempo_proceso AS tiempo_nueva,
    a.tiempo_proceso AS tiempo_anterior,
    ROUND(n.tiempo_proceso - a.tiempo_proceso, 2) AS diferencia_segundos,
    ROUND(((n.tiempo_proceso - a.tiempo_proceso) / a.tiempo_proceso) * 100, 2) AS porcentaje_empeoramiento,
    n.total_paginas
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
    AND n.tiempo_proceso > a.tiempo_proceso
ORDER BY (n.tiempo_proceso - a.tiempo_proceso) DESC
LIMIT 10;

-- =====================================================
-- QUERY PRIORITARIO 7: ANÁLISIS POR TAMAÑO DE LIBRO
-- ⭐⭐⭐ COMPLEMENTARIO
-- Compara rendimiento por categorías de tamaño
-- =====================================================
SELECT 
    CASE 
        WHEN n.total_paginas < 50 THEN 'Pequeño (<50 págs)'
        WHEN n.total_paginas < 100 THEN 'Mediano (50-100 págs)'
        WHEN n.total_paginas < 200 THEN 'Grande (100-200 págs)'
        ELSE 'Muy Grande (>200 págs)'
    END AS categoria_tamaño,
    COUNT(*) AS cantidad_libros,
    ROUND(AVG(n.tiempo_proceso), 2) AS tiempo_promedio_nueva_segundos,
    ROUND(AVG(n.tiempo_proceso) / 60, 2) AS tiempo_promedio_nueva_minutos,
    ROUND(AVG(a.tiempo_proceso), 2) AS tiempo_promedio_anterior_segundos,
    ROUND(AVG(a.tiempo_proceso) / 60, 2) AS tiempo_promedio_anterior_minutos,
    ROUND(AVG(a.tiempo_proceso - n.tiempo_proceso), 2) AS mejora_promedio_segundos,
    ROUND(AVG(((a.tiempo_proceso - n.tiempo_proceso) / a.tiempo_proceso) * 100), 2) AS porcentaje_mejora_promedio,
    ROUND(AVG(n.tiempo_proceso / NULLIF(n.total_paginas, 0)), 2) AS tiempo_por_pagina_nueva,
    ROUND(AVG(a.tiempo_proceso / NULLIF(a.total_paginas, 0)), 2) AS tiempo_por_pagina_anterior
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
GROUP BY 
    CASE 
        WHEN n.total_paginas < 50 THEN 'Pequeño (<50 págs)'
        WHEN n.total_paginas < 100 THEN 'Mediano (50-100 págs)'
        WHEN n.total_paginas < 200 THEN 'Grande (100-200 págs)'
        ELSE 'Muy Grande (>200 págs)'
    END
ORDER BY AVG(n.tiempo_proceso / NULLIF(n.total_paginas, 0));

-- =====================================================
-- QUERY PRIORITARIO 8: DATOS PARA SCATTER PLOT
-- ⭐⭐⭐ COMPLEMENTARIO
-- Relación entre número de páginas y tiempo de procesamiento
-- =====================================================
SELECT 
    n.digest,
    n.id_libro AS id_libro_nueva,
    a.id_libro AS id_libro_antigua,
    n.total_paginas,
    n.tiempo_proceso AS tiempo_nueva_segundos,
    ROUND(n.tiempo_proceso / 60, 2) AS tiempo_nueva_minutos,
    a.tiempo_proceso AS tiempo_anterior_segundos,
    ROUND(a.tiempo_proceso / 60, 2) AS tiempo_anterior_minutos,
    ROUND(n.tiempo_proceso / NULLIF(n.total_paginas, 0), 2) AS tiempo_por_pagina_nueva,
    ROUND(a.tiempo_proceso / NULLIF(a.total_paginas, 0), 2) AS tiempo_por_pagina_anterior
FROM libros n
INNER JOIN libros_arquitectura_anterior a ON n.digest = a.digest
WHERE n.estado_procesamiento = 'completado'
    AND a.estado_procesamiento = 'completado'
    AND n.digest IS NOT NULL
    AND a.digest IS NOT NULL
    AND n.total_paginas > 0
ORDER BY n.total_paginas ASC;

-- =====================================================
-- NOTAS IMPORTANTES:
-- =====================================================
-- 1. Ajusta el nombre de la tabla según tu BD:
--    - "libros" → tu tabla actual
--    - "libros_arquitectura_anterior" → tabla con datos anteriores
--
-- 2. IMPORTANTE: Los queries de comparación usan DIGEST para hacer match
--    entre las arquitecturas, NO id_libro, ya que los IDs pueden no coincidir.
--    Asegúrate de que ambas tablas tengan el campo "digest" poblado.
--    El JOIN se hace por: n.digest = a.digest
--
-- 3. Si no tienes tabla separada para arquitectura anterior:
--    - Opción A: Crea una tabla temporal con los datos anteriores
--    - Opción B: Si los datos están en la misma tabla con un campo
--      de versión/arquitectura, ajusta los JOINs
--    - Opción C: Importa datos desde CSV/Excel a una tabla temporal
--
-- 4. Verifica el valor exacto de "estado_procesamiento":
--    Puede ser 'completado', 'completo', 'finalizado', etc.
--
-- 5. Los tiempos están en segundos según la descripción.
--    Los queries incluyen conversiones a minutos y horas.
--
-- 6. Los queries que usan digest filtran con: AND digest IS NOT NULL
--    para asegurar que solo se comparen libros que tienen digest válido
--
-- 7. Para PostgreSQL: Cambia NULLIF por CASE WHEN
--    Para SQL Server: Ajusta las funciones de fecha
--
-- =====================================================
