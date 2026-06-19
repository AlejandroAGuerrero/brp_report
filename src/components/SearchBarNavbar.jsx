import React, { useState, useRef, useContext, useEffect } from 'react';
import { Paper, List, ListItem, ListItemText, ListItemButton, Typography, Chip, Popper, ClickAwayListener } from '@mui/material';
import { ThemeContext } from '../context/ThemeContext';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate, useLocation } from 'react-router-dom';
import SearchInput from 'react-search-input';

const siteIndex = [
  {
    path: "/",
    title: "Presentación del Proyecto",
    content: "Barpe es una biblioteca virtual que reúne una colección de libros, principalmente de arte, con texto reconocido e indexado mediante un sistema Solr. En esta nueva versión, Barpe incorpora modelos de inteligencia artificial para transcribir textos con mayor precisión y un buscador semántico que facilita búsquedas más contextuales y relevantes. Una herramienta inteligente para descubrir, entender y gestionar tu biblioteca digital. Objetivos. 1. Transcripción de textos de los libros originales a una precisión del 95%Específico: Realizar transcripción de los libros de arte asegurando que las transcripciones sean lo más precisas al original, aparte de, realizar estos procesos en todas las páginas en un tiempo de no mas de 4 meses.Medible: Alcanzar una precisión del 95% en la transcripción de los textos y realizar las transcripciones de los libros en un tiempo de no mas de 4 meses. Alcanzable: Utilizar modelos de OpenAI avanzados para lograr la precisión deseada y modificar metodos de conversión para reducir tiempos de procesamiento. Realista: Dada la tecnología actual y los recursos disponibles, es factible alcanzar esta precisión con un enfoque adecuado en la calidad de los datos, entrenamiento de modelos y herramientas de conversión de formatos. Tiempo limitado: Completar la transcripción y limpieza de textos para el 30 de septiembre de 2024.Progreso: Se ha obtenido por el momento una precisión en las transcripciones de un rango de entre 85% - 90% 2. Detección de imágenes dentro de las páginas de los libros Específico: Identificar y clasificar las páginas que contienen imágenes dentro de los libros de arte. Medible: Lograr una tasa de detección del 98% de las páginas con imágenes. Alcanzable: Implementar modelos de IA para la detección de imágenes y realizar entrenamientos para mejorar la precisión de detección. Realista: Los avances en visión por computadora y la disponibilidad de herramientas como OpenAI hacen que este objetivo sea realista con un enfoque adecuado. Tiempo limitado: Completar la detección de imágenes para el 15 de octubre de 2024. Progreso: Se ha alcanzado una una efectividad en la identificación de páginas de hasta un 98% 3. Descripción de las imágenes detectadas Específico: Identificar y generar descripciones para todas las imágenes presentes en las páginas de los libros, asegurando una cobertura completa. Medible: Lograr detectar y describir el 95% de las imágenes presentes en los libros procesados. Alcanzable: Implementar un sistema de detección de imágenes robusto y un procesamiento secuencial para asegurar que cada imagen sea procesada. Realista: Con los algoritmos actuales de visión por computadora es posible identificar todas las imágenes en un documento estructurado. Tiempo limitado: Completar la detección y descripción completa de imágenes para el 30 de octubre de 2024. Progreso: Se ha alcanzado un 95% de cobertura en la detección de imágenes en los libros procesado 4. Calidad de Descripción de las imágenes detectadas Específico: Generar descripciones textuales para imágenes o ilustraciones, incluyendo detalles sobre texturas, composición, elementos representados y contexto historico. Medible: Alcanzar una precisión del 90% en la descripción detallada de los elementos visuales (formas, sujetos y estilo artístico). Alcanzable: Utilizar modelos de IA con visión de imágenes y generación de lenguaje natural. Realista: Los modelos actuales permiten identificar y describir elementos visuales complejos, especialmente en obras de arte documentadas. Tiempo limitado: Alcanzar la calidad de 90% de las descripciones para el 30 de octubre de 2024. Progreso: Se ha alcanzado un rango de calidad descriptiva de 87% - 90% en términos de precisión y detalle 5. Implementación de búsqueda semántica Específico: Desarrollar e implementar un sistema de búsqueda semántica utilizando embeddings y bases de datos vectoriales. Medible: Lograr un tiempo de respuesta promedio de menos de 2 segundos por consulta y una precisión del 85% en los resultados de búsqueda. Alcanzable: Aprovechar las capacidades de las estructuras de bases de datos vectoriales y embeddings para lograr busquedas de contexto semantico. Realista: Dada la escalabilidad de bases de datos y la eficiencia de la conversión vectorial de embeddings, este objetivo es realista con una implementación adecuada. Tiempo limitado: Implementar y probar el sistema de búsqueda semántica para el 15 de noviembre de 2024. Herramientas Python Open AI Fine Tuning Direct Preference Optimization Cohere Pinecone MySQL Cursor"
  },
  {
    path: "/equipo",
    title: "Equipo",
    content: "Líderes de Proyecto Juan Ricardo Pérez Escamilla Costas Director de Proyecto Carlos Pérez Director de Proyecto Consuelo Saizar Guerrero Experta en Escritura y Editora Julia de la Fuente Experta en Escritura y Editora "
  },
  {
    path: "valor-agregado",
    title: "Nuevas Funciones",
    content: "Modelos de IA Implementados El proyecto ha evolucionado en su implementación de modelos de inteligencia artificial, mejorando constantemente sus capacidades para ofrecer resultados más precisos y eficientes. OpenAI GPT-4o Fase inicial Implementación y funcionalidades: Análisis inicial de documentos y clasificación temática OCR avanzado y corrección contextual Procesamiento básico de imágenes y elementos visuales Efectividad tras entrenamiento: Transcripción 92% Análisis 95% 3 entrenamientos realizados Gemini Flash-1.5 Fase actual Mejoras implementadas: Efectividad alta sin entrenamiento específico Análisis más detallado de elementos visuales y artísticos Optimización de costos de procesamiento Efectividad sin entrenamiento: Precisión 93% El procesamiento de documentos es una parte fundamental del sistema, permitiendo convertir documentos físicos en información digital estructurada para su análisis y búsqueda. Precisión 96% Velocidad 250 pág/h Calidad OCR 93% El sistema de búsqueda semántica permite encontrar información relevante basada en el significado del contenido, más allá de las coincidencias exactas de palabras clave. Embeddings Conversión vectorial Características: Transformación de texto a vectores de 1536 dimensiones Preservación del significado semántico y contextual Tecnología basada en modelos avanzados de IA Almacenamiento Vectorial Base de datos vectorial Ventajas: Búsqueda ultrarápida por similitud semántica Escalabilidad para millones de documentos Optimización para consultas complejas Las innovaciones implementadas en el sistema permiten mejorar la experiencia del usuario y maximizar la eficiencia en la recuperación de información relevante. Re-ranking Refinamiento de resultados Funcionamiento: Reordenamiento inteligente de resultados de búsqueda Mejora la precisión hasta un 35% sobre la búsqueda básica Análisis profundo de la relevancia contextual Rendimiento Optimizado Arquitectura escalable Características técnicas: Balanceo de carga y sistemas distribuidos Recuperación de resultados en menos de 100ms Infraestructura cloud escalable automáticamente"  
  },
  {
    path: "/busqueda-semantica/cohere-pinecone",
    title: "Cohere Pinecone",
    content: "Integración Cohere | Pinecone (Nivel código) Paso 1: Se conecta a Pinecone (como abrir la puerta de la biblioteca) Paso 2: Crea un espacio principal (índice) si no existe, como crear una nueva biblioteca Paso 3: Organiza diferentes secciones dentro de esta biblioteca: • DOCS: Para documentos generales • Book: Para libros • Literature: Para literatura • Article: Para artículos • Book Chapter: Para capítulos de libros • Dataset: Para conjuntos de datos • Learning Object: Para materiales educativos Paso 4: Verifica si estas secciones ya existen y permite: • Ver cuántos elementos hay en cada sección • Limpiar una sección si es necesario • Crear nuevas secciones automáticamente Es como tener un bibliotecario digital que mantiene todo organizado y te dice exactamente dónde está cada cosa."
  },
  {
    path: "/busqueda-semantica/vector-metadata",
    title: "Vector Metadata",
    content: "Paso 1: Recolección de Información • Obtiene el contenido de libros desde una base de datos • Organiza la información página por página • Guarda detalles importantes como el título, autor, número de página, genero y texto completo Paso 2: Procesamiento Inteligente • Convierte el texto en un formato especial que las computadoras entienden mejor • Utiliza una herramienta llamada Cohere que ayuda a entender el significado del texto • Crea un embedding para cada página del libro Paso 3: Organización y Almacenamiento • Guarda toda la información en una base de datos especial (Pinecone) • Organiza los libros por categorías (literature, article, book, etc.) • Insertar el embedding (vector) en el namespace de la categoría del libro • Mantiene un registro de qué páginas ya han sido procesadas ¿Para qué sirve? • Permite buscar información en los libros de forma más inteligente • Ayuda a encontrar contenido similar entre diferentes libros • Facilita la organización de grandes cantidades de información"
  },
  {
    path: "/busqueda-semantica/rerank-service",
    title: "Rerank Service",
    content: "Búsqueda Rerank Cohere Pinecone Python Cursor Paso 1: Preparación del Sistema El sistema se conecta con dos herramientas principales: Pinecone (una biblioteca digital especial) y Cohere (un asistente que ayuda a entender el lenguaje humano). Paso 2: Recepción de tu Pregunta Cuando escribes una pregunta, el sistema la recibe y se prepara para buscar la mejor respuesta posible. Paso 3: Traducción Inteligente Tu pregunta se traduce a un 'lenguaje especial' que las computadoras pueden entender mejor, como si tradujéramos del español al inglés, pero en este caso es a números que representan el significado de tus palabras. Paso 4: Búsqueda en la Biblioteca Digital El sistema busca en diferentes secciones de la biblioteca digital (llamadas 'namespaces'). Cada sección puede contener diferentes tipos de documentos, como libros, artículos o documentos técnicos. Paso 5: Mejora de Resultados con Rerank Si activaste la opción de 'rerank', el sistema revisa dos veces los resultados. Es como si primero encontrara 10 libros y luego los ordenara del más útil al menos útil para tu pregunta. Paso 6: Organización de la Información Por cada documento encontrado, el sistema prepara un resumen con información importante: el título del libro, el autor, la página donde se encontró la información y el fragmento de texto relevante. Paso 7: Presentación Final Finalmente, todos los resultados se ordenan por relevancia (qué tan bien responden a tu pregunta) y se te muestran de una manera fácil de entender."
  },
  {
    path: "/busqueda-semantica/rerank-search-app",
    title: "Rerank Search App",
    content: "Sistema de Autenticación Login seguro con usuario y contraseña Gestión de sesiones con JWT Protección de rutas privadas Panel de administración de usuarios Motor de Búsqueda Semántica Búsqueda avanzada con embeddings de Cohere Indexación vectorial en Pinecone Reordenamiento de resultados con Rerank Filtros contextuales inteligentes Integración de Servicios Conexión con API de Cohere para generación de embeddings Gestión de índices vectoriales en Pinecone Procesamiento de resultados con Rerank Sistema de caché para optimización"
  },
  {
    path: "/busqueda-semantica/api-rerank",
    title: "API Rerank",
    content: "Instrucciones para instalar y ejecutar rerank-searcher en Ubuntu 1. INSTALACIÓN DE REQUISITOS PREVIOS sudo apt update sudo apt install python3-venv python3-full 2. CREAR Y CONFIGURAR ENTORNO VIRTUAL # Ir al directorio del proyecto cd /var/www/html/rerank-service # Crear entorno virtual python3 -m venv venv # Activar entorno virtual source venv/bin/activate # Instalar dependencias pip install fastapi uvicorn cohere pinecone-client pydantic 3. PROBAR EL SCRIPT # Ejecutar directamente para verificar errores python rerank_searcher.py # O con uvicorn uvicorn rerank_searcher:app --host 0.0.0.0 --port 8000 4. CONFIGURAR PM2 # Instalar Node.js si no está instalad curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash - sudo apt install nodejs # Instalar PM2 sudo npm install -g pm2 # Crear directorio para logs mkdir -p /var/www/html/rerank-service/logs # Iniciar con PM2 pm2 start rerank_searcher.py \ --name rerank-searcher \ --interpreter /var/www/html/rerank-service/venv/bin/python \ --log /var/www/html/rerank-service/logs/rerank-searcher.log \ --time 5. COMANDOS ÚTILES DE PM2 # Ver estado de los procesos pm2 status # Ver logs pm2 logs rerank-searcher # Reiniciar el proceso pm2 restart rerank-searcher # Detener el proceso pm2 stop rerank-searcher # Eliminar el proceso de PM2 pm2 delete rerank-searcher # Configurar inicio automático pm2 startup pm2 save 6. NOTAS IMPORTANTES La API estará disponible en http://tu-ip:8000 Documentación de la API en http://tu-ip:8000/docs Verificar que las API keys de Cohere y Pinecone sean válidas Para desactivar el entorno virtual: deactivate 7. PRUEBA DE LA API # Ejemplo de petición con curl curl -X POST http://localhost:8000/search \ -H Content-Type: application/json \ -d {query: test, namespace: test, top_k: 2, operation: 1}"
  },
  {
    path: "/busqueda-semantica/aws-ec2",
    title: "AWS EC2",
    content: "¿Qué es AWS EC2? Amazon EC2 (Elastic Compute Cloud) es un servicio de AWS que proporciona capacidad computacional en la nube. Es como tener una computadora virtual que puedes configurar y usar para ejecutar tus aplicaciones. Pasos para Crear una Instancia EC2 1. Iniciar Sesión: Accede a la consola de AWS 2. Seleccionar AMI: Elige el sistema operativo (Ubuntu, Amazon Linux, etc.) 3. Tipo de Instancia: Selecciona los recursos (CPU, RAM) 4. Configurar Seguridad: Define reglas de firewall y acceso Consideraciones de Seguridad • Usar grupos de seguridad para controlar el tráfico • Mantener las claves SSH seguras • Actualizar regularmente el sistema operativo Recursos y Costos Capa gratuita disponible para nuevas cuentas Costos basados en el uso por horaOpciones de instancias bajo demanda y reservadas"
  },
  {
    path: "/busqueda-semantica/problemas",
    title: "Problemas Comunes",
    content: "Problemas Comunes y Soluciones Problema con npm run build En ocasiones, el comando npm run build puede tardar demasiado tiempo cuando se ejecuta directamente en el servidor. Esto puede deberse a limitaciones de recursos o problemas de conectividad. Solución Recomendada: La mejor práctica es realizar el build en tu entorno local y subir la carpeta build al repositorio. Sigue estos pasos: En tu entorno local, ejecuta: npm run build Sube la carpeta build generada a tu repositorio Git: git add build/ git commit -m 'Add production build' git push En el servidor, actualiza el repositorio: git pull Reinicia el servicio de PM2: pm2 restart all Esta solución es más eficiente ya que: • Aprovecha los recursos de tu máquina local para el build • Reduce el tiempo de despliegue en el servidor • Minimiza el riesgo de errores durante el proceso de build en el servidor"
  },
  {
    path: "/reportes/reporte23ene25",
    title: "Reporte 23 Enero 2025",
    content: "Reporte Ejecutivo - 23/ENE/25 Respaldo del Sistema Se realizó un respaldo completo de todos los archivos alojados en el servidor de BARPE, con un volumen total de 626 GB. El proceso se inició aproximadamente a las 23:00 horas, siguiendo una secuencia ordenada de respaldo. Secuencia de respaldo: 1. Códigos y libros de Barpe 2. Códigos de implementación de OpenAI 3. Códigos de pruebas 4. Respaldo del sistema Solr Archivos Respaldados: barpebkup/correos_sintesis barpebkup/backup_configs barpebkup/solr_backup barpebkup/libros_barpe barpebkup/ocr_barpe barpebkup/glacier-test barpebkup/barpe barpebkup/index barpebkup/info barpebkup/sim barpebkup/barpe_ai barpebkup/prueba_tiempo Modificación de Código Se llevó a cabo una revisión y modificación del código, ya que en algunos casos OpenAI dejaba de procesar los textos utilizando el modelo entrenado. Este problema representaba un obstáculo para garantizar la completitud del procesamiento de los datos. Este ajuste es crucial porque necesitamos asegurar que el 100% de los textos sean procesados correctamente. Una vez implementados los cambios, los textos se obtienen de manera precisa y completa, mejorando la fiabilidad del sistema Beneficio: Garantizar la calidad e integridad de los datos procesados permite una mejor experiencia en los flujos de trabajo posteriores, como la indexación, análisis y recuperación de información."
  },
  {
    path: "/reportes/report30ene25",
    title: "Reporte 30 Enero 2025",
    content: "Reporte Ejecutivo: IAs y Entrenamiento Comparativas de IAs y DeepSeek Se generó un script que replica la funcionalidad de nuestros servicios de OpenAI en BARPE, pero utilizando la API de Gemini. Este código utiliza el modelo 'gemini-1.5-flash', que es gratuito pero tiene las siguientes limitaciones: 15 solicitudes por minuto (RPM) 1 millón de tokens por minuto 1500 solicitudes por día Criterios de Evaluación: Integridad (Int) Evalúa qué tan fiel es el contenido transcrito respecto al texto original, considerando precisión en palabras, números y signos. Estructura (Est) Mide si el texto se transcribió en el formato deseado, manteniendo la organización y disposición requerida. Orden (Ord) Evalúa si se respetó la secuencia correcta del texto original en la transcripción final. Resumen de Resultados: DeepSeek Obtuvo el mejor rendimiento general con 97.9%, destacando especialmente en integridad (9.87) y estructura (10). Gemini Segundo mejor rendimiento con 95.9%, con excelente estructura (10) y muy buena integridad (9.68). OpenAI Rendimiento de 88.9%, con buenos resultados en orden (9.2) pero más variable en integridad (8.48)."
  },
  {
    path: "/reportes/reporte13feb25",
    title: "Reporte 13 Febrero 2025",
    content: "Desarrollo de API Procesadora ¿En qué consiste? Razón de Desarrollo La principal razón del desarrollo es permitir que el script de Python, en lugar de ejecutarse localmente mediante línea de comandos, esté disponible como un servicio web accesible a través de solicitudes HTTP. Esto facilita que otras aplicaciones o servicios interactúen con el código sin necesidad de ejecutarlo manualmente. Por ejemplo, BARPE únicamente necesitaría realizar una solicitud POST a la API para ejecutar el proceso del script. Desarrollo Se mantuvieron todos los subprocesos del código actual: conversión, división, almacenamiento en la base de datos y los servicios de OpenAI. Sin embargo, se implementaron cambios para mejorar el control de información: Actualización de estados: Implementación de cambios de estado de procesamiento tanto para páginas como para libros.Portada: Se agregó el campo digest a la tabla Libros, que se adjunta desde BARPE junto con los metadatos. La API convierte la primera página a PNG y la almacena en uploads, renombrándola con el digest. Sistema de reintentos: Implementación de un sistema de retries para los servicios de OpenAI con un máximo de 10 intentos en caso de pérdida de conexión. Estructura de Datos Entrada: {'id_externo': '','titulo': '', 'autor': '', 'categoria': '', 'ruta_pdf': '', 'digest': '', 'editionyear': '','monthedition': ''} Salida: { 'status': 'success', 'id_libro': '', 'ruta_portada': '', 'mensaje': 'ok'}"
  },
  {
    path: "/reportes/reporte27feb25",
    title: "Reporte 27 Febrero 2025",
    content: "Comparativa de Precios: OpenAI vs Gemini Precios OpenAI Precios Gemini Precios de Entrenamiento OpenAI Análisis de Costos - Gemini 1.5 Flash Análisis de Costos Proyectados Costo promedio por página: $0.000366 USD Proyección para 550,000 páginas: Costo total estimado: $201.30 USD Equivalente a: $4,116.59 MXN Comparativa: El costo actual con OpenAI (incluyendo los 3 modelos de identificación, descripción y transcripción) más $0.01 USD de Notable por página es de $208,187.98 USD"
  },
  {
    path: "/reportes/reporte06mar25",
    title: "Reporte 06 Marzo 2025",
    content: "Beneficios de la Nueva Arquitectura: Organización Modular: Mejora significativa en la navegabilidad y mantenimiento del código, permitiendo localizar y modificar componentes específicos de manera eficiente. Escalabilidad Optimizada: Facilita la incorporación de nuevas funcionalidades y servicios sin comprometer la integridad del sistema existente. Separación de Responsabilidades: Clara delimitación de funciones para cada componente, reduciendo la complejidad y mejorando la mantenibilidad. Reutilización de Componentes: Maximiza la eficiencia del desarrollo permitiendo la reutilización de controladores y modelos a través de diferentes rutas y servicios. Para la implementación de esta nueva arquitectura, se seleccionó FastAPI como framework principal, destacando por su rendimiento superior y su capacidad para generar documentación automática de API. Esta elección estratégica facilita tanto el desarrollo como el mantenimiento a largo plazo del sistema. Adicionalmente, se ha migrado el sistema de conexión a base de datos a aiomysql, una solución específicamente diseñada para entornos asincrónicos. Esta implementación, aunque técnicamente más compleja que mysql-connector-python, proporciona beneficios significativos en términos de rendimiento y concurrencia, permitiendo operaciones de base de datos no bloqueantes que optimizan el rendimiento general del sistema.     • Arquitectura en Capas: Implementación de una estructura jerárquica que separa claramente la lógica de negocio, el enrutamiento, los modelos de datos y la configuración del sistema. • Patrón MVC Adaptado: Adopción del patrón Modelo-Controlador específicamente optimizado para APIs RESTful, prescindiendo de la capa de Vista tradicional. • Arquitectura Modular: Organización del código en módulos independientes y cohesivos, facilitando el mantenimiento y la escalabilidad del sistema. Reporte Ejecutivo - 06/MAR/25 Modificaciones de API Se ha llevado a cabo una reestructuración completa de la arquitectura del proyecto API, implementando las mejores prácticas de desarrollo y patrones de diseño modernos. Este proceso de optimización se realizó siguiendo tres principios fundamentales:"
  },
  {
    path: "/reportes/reporte12mar25",
    title: "Reporte 12 Marzo 2025",
    content: "Reporte Ejecutivo - 12/MAR/25 Mejoras en el Procesamiento de Libros Se han implementado importantes actualizaciones en el sistema de procesamiento de libros, manteniendo la estructura base pero mejorando significativamente su funcionalidad a través de métodos HTTP. Las principales mejoras incluyen: 1. Detección Automática de Portadas Hemos incorporado un sistema inteligente que: • Analiza las primeras páginas del libro (15-20 páginas) • Identifica automáticamente cuál es la portada • Guarda la imagen con un nombre único para su fácil búsqueda • Tiene una precisión del 95% en sus resultados 2. Sistema de Seguimiento y Control Implementamos tres mejoras importantes: Control de Avance: Actualización en tiempo real del estado de cada página durante su procesamiento Registro de Errores: Sistema que detecta y registra cuando hay problemas en las consultas al modelo de IA Reprocesamiento Inteligente: Sistema automático que detecta páginas con errores y las procesa nuevamente Despliegue e Infraestructura La API ha sido desplegada exitosamente en el servidor BARPE (10.185), realizando las siguientes adaptaciones técnicas: • Actualización de Python 3.8 a 3.9.21 • Configuración de entorno virtual • Instalación de dependencias específicas • Base de datos alojada en AWS con conexión configurada Nota Importante: Actualmente operando con 9 API keys alternativas mientras se gestiona la API key definitiva con el soporte técnico de Google. Métodos de Consulta Implementados Consultas de Identificación • Obtención de ID de libro por digest o ID externo • Obtención de IDs de páginas por ID de libro Consultas de Contenido • OCR de página específica • Descripciones de imágenes por página • Tipo de página específica Métricas de Procesamiento • Conteo de libros y páginas (exitosos/fallidos) • Estadísticas de peticiones • Análisis de costos por fecha, modelo, libro y página"
  },
  {
    path: "/reportes/reporte20mar25",
    title: "Reporte 20 Marzo 2025",
    content: "Reporte Ejecutivo - 20/MAR/25 Evaluación de Mistral Fine Tuning Se ha realizado un análisis exhaustivo sobre las capacidades de entrenamiento de los modelos Mistral para determinar su viabilidad en el proyecto BARPE. Tras consultar la documentación oficial y fuentes especializadas, se presenta el siguiente informe: 1. Modelos Disponibles para Fine Tuning Según el sistema de Mistral, los únicos modelos que permiten entrenamiento son: • Mistral 7B • Mistral Small • Codestral • Mistral Nemo • Mistral Large 2 • Mistral 3B 2. Limitaciones para el Proyecto BARPE Identificamos limitaciones importantes para el proyecto: Modelos OCR No Entrenables: Los modelos específicos de OCR requeridos (mistral-ocr-2503-completion) no están disponibles para entrenamiento personalizado. Confirmación Externa: Esta limitación ha sido verificada mediante consultas a Claude y Perplexity. Implicaciones: No será posible ajustar el comportamiento del modelo OCR para optimizarlo específicamente para los documentos del proyecto BARPE. Fuentes de Información Para confirmar estas limitaciones, se consultaron las siguientes fuentes autorizadas: • Documentación oficial de Mistral • Consultas específicas a Claude sobre las capacidades de entrenamiento Nota Importante: Estas limitaciones son actuales y podrían cambiar en futuras actualizaciones de la plataforma Mistral. Rutas de Consumo API Se han generado rutas para las consultas de base de datos que obtienen información de consumo de tokens y registro de peticiones. Las API implementadas se organizan en tres categorías principales:"
  },
  {
    path: "/reportes/reporte27mar25",
    title: "Reporte 27 Marzo 2025",
    content: "Se seleccionaron una variedad de páginas con diferentes estructuras que se tenían almacenadas anteriormente, estas se pueden observar aquí. Teniendo ya el material de imágenes, se prosiguió a generar el 'dataset' de entrenamiento, este se conforma por inputs (imágenes de páginas) y outputs (salidas). NOTA: Al inicio se intentó generar un dataset con un archivo .csv pero al momento de importar no se acomodaban los datos en las columnas correspondientes aparte de que las imágenes únicamente se pueden adjuntar por medio de la interfaz de Google AI Studio Prompt Utilizado Ejemplos de páginas con clasificación Texto con imagen simple Texto con imagen complejo Solo imagen Imagen central compleja Texto complejo Texto simple Resultados El entrenamiento no ha dado resultados satisfactorios ya que al momento de adjuntar una imagen con estructura compleja como la siguiente: La prueba muestra 'texto con imagen simple' Sin embargo con la siguiente si responde con 'texto con imagen complejo': De igual manera con la siguiente indica que es de estructura simple: Posibles razones de fallo • El compendio de imágenes tiene cantidades variadas de las diferentes estructuras y eso puede afectar el reconocimiento de estructuras • Proporcionar mayor contexto al prompt como las características de las diferentes estructuras • Organización de clasificaciones de estructuras tal vez sea recomendable simplificar o reclasificar"
  },
  {
    path: "/reportes/reporte03abr25",
    title: "Reporte 03 Abril 2025",
    content: "Para recapitular, estos fueron los resultados de efectividad de transcripción de las pruebas anteriores con ambos modelos de reconocimiento óptico de caracteres aplicados al proyecto BARPE: Mistral OCR (mistral-ocr-2503-completion) 63% 63 de 100 páginas procesadas correctamente Gemini Flash 1.5 65% 65 de 100 páginas procesadas correctamente La principal observación de estos resultados fue que aquellas páginas con imagen central son las que no presentan muchos casos exitosos en ambos modelos. Análisis de Páginas con Imagen Central Por ende, se contabilizaron las páginas con y sin imagen central, con la siguiente distribución de resultados: Modelo	Con Imagen Central	Sin Imagen Central Gemini	7/31	58/69 Mistral 	2/31	61/69 Hallazgos Clave • Gemini presenta mejor rendimiento en páginas con imagen central (7/31) frente a Mistral (2/31). • Ambos modelos tienen comportamiento similar en páginas sin imagen central: Mistral (61/69) y Gemini (58/69). • La presencia de imágenes centrales reduce significativamente la efectividad de reconocimiento en ambos modelos. Planificación de Entrenamiento Con estos datos se empezó a planificar un entrenamiento específico para mejorar el rendimiento de los modelos OCR, tomando en cuenta mejores prácticas para el proceso. Recopilación de Datos El conjunto de datos debe ser diverso y equilibrado. Actualmente el entrenamiento cuenta con: Páginas con tres columnas	2 Páginas estándar con imagen(es)	23 Páginas con dos columnas	2 Páginas con dos columnas e imágenes	17 Páginas con imagen en medio o al centro y en dos columnas	9 Páginas estándar	25 De la misma manera, primero se hicieron pruebas con prompts específicamente diseñados para mejorar la clasificación y reconocimiento de la estructura de las páginas. Resultados Comparativos de Prompts A continuación se presentan los resultados de efectividad de los dos prompts diseñados para la clasificación de estructuras de páginas. Cada valor indica si el prompt fue capaz de identificar correctamente la estructura (1) o falló en la identificación (0). Prompt 1 41% 41 de 100 páginas identificadas correctamente Prompt 2 35% 35 de 100 páginas identificadas correctamente Conclusiones de la Prueba de Prompts • El Prompt 1 mostró una efectividad ligeramente superior (41%) en comparación con el Prompt 2 (35%). • El Prompt 1 parece ser más efectivo para identificar páginas con estructuras complejas. • El Prompt 2, aunque con menor efectividad general, muestra mejor rendimiento en algunos casos específicos donde el Prompt 1 falló. • En los resultados del primer prompt se presentó que la gran parte de las páginas las cataloga como 'página con imagen central y con columnas', siendo 56/100 páginas catalogadas así, las demás fueron catalogadas como 'Página con dos columnas e imágenes'.• El segundo prompt catalogó 69/100 como 'Página con imagen en medio o al centro y en dos columnas' y 26/100 como 'Página con dos columnas e imágenes'. • Se recomienda una combinación de ambos enfoques para el entrenamiento final del modelo."
  },
  {
    path: "/reportes/reporte10abr25",
    title: "Reporte 10 Abril 2025",
    content: "Reporte de Análisis Comparativo: Error de Copyright en Gemini vs Mistral Resumen del Análisis Este reporte presenta un análisis comparativo del procesamiento OCR entre los modelos Gemini y Mistral. Durante el procesamiento de varias páginas de libros, se identificó un problema recurrente con Gemini: el modelo detectaba contenido con copyright y se negaba a procesarlo, mientras que Mistral pudo procesar exitosamente el mismo contenido. Error de copyright en Gemini: El modelo identifica contenido protegido por derechos de autor y detiene el procesamiento, retornando un código de finalización 4, que indica que el modelo detectó que estaba reproduciendo material con copyright. Observaciones principales: Gemini detecta y respeta rigurosamente el contenido con copyright, lo que puede ser beneficioso para evitar problemas legales pero limita su utilidad para el OCR de libros. Mistral procesa exitosamente el mismo contenido, sin restricciones por copyright, lo que lo hace más adecuado para nuestro caso de uso específico. Este comportamiento es consistente en todos los casos analizados, lo que sugiere una diferencia fundamental en cómo estos modelos gestionan el contenido con derechos de autor. Conclusión Basándose en los resultados del análisis, Mistral emerge como la opción preferida para el procesamiento OCR de libros en el proyecto BARPE, ya que no presenta las limitaciones relacionadas con la detección de copyright que exhibe Gemini. Esta ventaja es crucial para nuestro objetivo de procesar grandes volúmenes de contenido literario. Recomendaciones 1. Utilizar Mistral como modelo principal para el OCR de libros en el proyecto. 2. Mantener Gemini como opción secundaria para contenido donde la protección de copyright no sea un problema o para tareas donde sus otras capacidades sean necesarias. 3. Considerar la implementación de un sistema de fallback: intentar primero con Mistral y, en caso de fallo, recurrir a métodos alternativos."
  },
  {
    path: "/reportes/reporte10abr25_anibal",
    title: "Reporte 10 Abril 2025 - Aníbal",
    content: "Resumen de resultados obtenidos con los cuatro prompts evaluados para la clasificación de estructuras de páginas: 30% Prompt 1 38% Prompt 2 27% Prompt 4 Hallazgos Clave • El Prompt 2 muestra la mayor efectividad con un 38% de éxito. • El Prompt 4 presenta la menor efectividad con un 27%. Clasificación de Estructuras de Páginas Cada prompt clasificó las páginas de manera diferente. A continuación se muestra la distribución de las clasificaciones principales: Prompt	Tipo de Clasificación	Cantidad de Páginas Prompt 1	Página en dos columnas e imágenes	93 Prompt 2	Página con imagen central y texto en columnas	79 Prompt 4	Página con imagen dominante	100 Observaciones • En el Prompt 1, 93 páginas fueron catalogadas como 'Página en dos columnas e imágenes'. • En el Prompt 2, 79 páginas fueron catalogadas como 'Página con imagen central y texto en columnas'. • En el Prompt 4, 100 páginas fueron catalogadas como 'Página con imagen dominante'. • Se recomienda evaluar la precisión de estas clasificaciones y considerar una combinación de enfoques para obtener mejores resultados. Prompts Utilizados A continuación se pueden visualizar los diferentes prompts utilizados para la clasificación de la estructura de las páginas: Resultados Comparativos de Prompts A continuación se presentan los resultados de efectividad de los cuatro prompts diseñados para la clasificación de estructuras de páginas: Prompt	Efectividad	Observación Principal Prompt 1 30%	93 páginas catalogadas como 'Página en dos columnas e imágenes' Prompt 2 38%	79 páginas catalogadas como 'Página con imagen central y texto en columnas' Prompt 4 27%	Sin observaciones específicas destacables Conclusiones de la Prueba de Prompts • El Prompt 2 mostró la mayor efectividad con un 38% de éxito. • El Prompt 4 presentó la menor efectividad con un 27%. • Se recomienda una combinación del Prompt 2 y Prompt 4 para obtener mejores resultados en la clasificación de estructuras."
  },
  {
    path: "/reportes/reporte12may25",
    title: "Reporte 12 Mayo 2025",
    content: "Informe de Mejoras en Procesamiento OCR y Avances en Entrenamiento Errores en el Procesamiento OCR con Gemini Durante el procesamiento de libros, se identificaron errores en 6 de ellos, específicamente durante el procesamiento de OCR que realiza Gemini. El error reportado es el siguiente: Invalid operation: The `response.parts` quick accessor requires a single candidate, but but `response.candidates` is empty. This appears to be caused by a blocked prompt, see `response.prompt_feedback`: block_reason: PROHIBITED_CONTENT Este error indica que Gemini no puede procesar contenido que considera prohibido. Se presentó comúnmente en páginas con desnudos, como representaciones de Adán y Eva en textos religiosos o históricos. Solución Implementada Se realizaron modificaciones en el código del procesamiento de libros, agregando condiciones para que cuando se detecte el error con la frase 'PROHIBITED_CONTENT', el proceso se redirija automáticamente a Mistral para la transcripción del texto. Mejoras en el Procesamiento con Mistral Además de implementar Mistral como alternativa para el procesamiento de contenido rechazado por Gemini, se realizaron mejoras adicionales a la función de procesamiento de Mistral. Problema Identificado Mistral incluía en la transcripción referencias a imágenes en formato Markdown, como: ![img-0.jpeg](img-0.jpeg) Esto interfería con la calidad de la transcripción, añadiendo texto que no formaba parte del contenido original. Solución Implementada Se agregó a la función de procesamiento de Mistral una operación adicional que elimina del texto generado la lógica modal de imágenes, mediante expresiones regulares. re.sub(r'!\[img-\d+\.jpeg\]\(img-\d+\.jpeg\)', '', texto) De esta manera se garantiza obtener solamente la transcripción del texto sin elementos adicionales. Resultado Las mejoras implementadas permiten obtener transcripciones más limpias, eliminando automáticamente los elementos que no forman parte del texto original en la imagen. Avances en Entrenamiento con Vertex AI Durante la semana se investigó cómo realizar entrenamientos de Gemini mediante Vertex AI, ya que desde Google AI Studio esta función ya no está disponible. El proceso requiere almacenar las imágenes en Google Cloud Storage. Almacenamiento en GCS Se ha implementado un bucket en Google Cloud Storage que actualmente contiene las imágenes utilizadas anteriormente en el entrenamiento de OpenAI. Características del Bucket: Tamaño: 375 MB (0.375 GB) Recuperación de datos gratuita Costos Estimados Google Cloud clasifica las operaciones en dos tipos con diferentes costos: Estimación mensual: $0.02 USD o $0.30 MXN (según la estimación de Google Storage)"
  },
  {
    path: "/reportes/reporte23may25",
    title: "Reporte 23 Mayo 2025",
    content: "Reporte de Efectividad del Modelo Entrenado Resultados del Entrenamiento **Se procesaron 76 páginas con imágenes**, el modelo entrenado logró una **efectividad de 69.73%**, teniendo **53 aciertos de 76**. 69.73% Efectividad General 53 Aciertos 76 Total Procesadas Hallazgo Principal El modelo muestra un rendimiento sólido con una efectividad del 69.73%, logrando 53 clasificaciones correctas de un total de 76 páginas procesadas. Análisis de Errores Comunes Aunque no se tienen un conteo específico de los errores comunes, aquellos identificados fueron: División innecesaria de imágenes Haciendo dos descripciones de una sola imagen por poner un ejemplo Malinterpretación de ilustraciones Dando descripciones que no están del todo familiares a lo que se ve Análisis de Páginas con Marcas de Agua **Sin embargo, había 36 páginas con marcas de agua** y de estas **solo se presentaron errores en 8**. 77.78% Efectividad con Marcas de Agua 28 Éxitos con Marcas de Agua 8 Errores con Marcas de Agua Resultado Destacado El modelo demostró una excelente capacidad para manejar páginas con marcas de agua, con una efectividad del 77.78% en este subconjunto específico. Recursos de Entrenamiento Los siguientes recursos fueron utilizados para el entrenamiento del modelo: Carpeta de Imágenes Conjunto de imágenes utilizadas para el entrenamiento del modelo Excel de Entrenamiento Datos estructurados utilizados para generar el entrenamiento"
  },
  {
    path: "/reportes/reporte30may25",
    title: "Reporte 30 Mayo 2025",
    content: "Comparación de Modelos y Entrenamientos - 30 Mayo 2025 Evolución del Rendimiento **Progresión significativa en la efectividad del modelo**, desde un **73.68%** en el segundo entrenamiento hasta un **88.15%** con Flash 2.5, mostrando una **mejora continua** en el procesamiento de imágenes. Segundo Entrenamiento 73.7% 56/76 aciertos Flash 2.0 82.9% 63/76 aciertos Flash 2.5 88.2% 67/75 aciertos Flash 2.0 (Prompt 2) 90.8% 69/76 aciertos Error Principal a Corregir Descripciones de Marcas de Agua **El problema más crítico** que persiste en todos los modelos son las descripciones incorrectas de las marcas de agua, con errores que van desde **6 a 7 páginas** de un total de **36 páginas** con marcas. Segundo Entrenamiento 7 errores de marcas de agua Efectividad: 80.6 Flash 2.0 6 errores de marcas de agua Efectividad: 83.3 Flash 2.5 6 errores de marcas de agua Efectividad: 83.3% Flash 2.0 (Prompt 2) 4 errores de marcas de agua Efectividad: 88.9% Prioridad de Mejora Las descripciones de marcas de agua representan el **16.7% - 19.4%** de todos los errores del modelo. Reducir estos errores podría aumentar significativamente la efectividad general. Errores Adicionales Identificados Además del error principal de marcas de agua, se identificaron errores específicos en el modelo Flash 2.0: 4 Descripciones en Inglés El modelo generó descripciones en inglés cuando se esperaba español 1 Descripción Errónea Descripción completamente incorrecta del contenido de la imagen Cambio de Prompt La modificación del prompt ha tenido un impacto significativo en los resultados. Utilizando gemini-flash-2.0 con el prompt 2 se obtuvo un porcentaje de efectividad de 90.78%con solo 4 errores de marca de agua, 2 descripciones erróneas y un error donde no se dividió correctamente la imagen. Prompt 1 Prompt original utilizado en los primeros entrenamientos Prompt 2 Prompt optimizado que mejoró significativamente los resultados Resultados con Prompt 2 (gemini-flash-2.0) 90.8% Efectividad 69 Aciertos (76 total) 4 Errores de Marcas de Agua 3 Otros Errores Conclusión del Cambio de Prompt • La optimización del prompt mejoró la efectividad en +7.89% (de 82.89% a 90.78%) • Se redujo significativamente la cantidad de errores de marcas de agua (de 6 a 4) • Se eliminaron completamente las descripciones en inglés • La efectividad con marcas de agua mejoró de 83.33% a 88.89%"
  },
  {
    path: "/reportes/reporte04jun25",
    title: "Reporte 04 Junio 2025",
    content: "Actualización de la API de BARPE - 4 Junio 2025 Modificaciones en la API de BARPE Mejoras de Modularización y Especificidad de Modelos Archivo .env Se agregaron variables de entorno para determinar un modelo diferente para cada proceso: • MODELO_OCR: Para el reconocimiento óptico de caracteres • MODELO_IDENTIFICACION: Para la identificación de elementos visuales • MODELO_DESCRIPCION: Para la generación de descripciones detalladas Esta modificación permite utilizar modelos específicos y optimizados para cada tarea. Archivo libro_controller.py Se declararon todos los modelos al inicio del controlador: • Inicialización de modelos desde variables de entorno • Definición clara de los diferentes contextos de uso • Estructuración modular para facilitar la escalabilidad Esta mejora permite una gestión más organizada de los modelos y sus dependencias. Archivo gemini_service.py Se modificó la forma en que se reciben los modelos en cada método: • Cada método ahora recibe específicamente el modelo que debe utilizar • Se implementó un sistema de inyección de dependencias para los modelos • Refactorización para utilizar cada modelo en su respectiva función Estos cambios permiten una mayor flexibilidad y especificidad en el uso de cada modelo de IA. Implementación Exitosa • Se integró el nuevo prompt optimizado que mejora la detección de marcas de agua • Se realizaron pruebas locales exhaustivas con diversos escenarios de uso • Los tres integrantes del equipo revisaron y validaron el funcionamiento • Se verificó que los cambios no afectaran la compatibilidad con sistemas existentes Funcionamiento exitoso  Comparación de Precios: Gemini 1.5 vs 2.0 Análisis de Costos para Procesamiento del Acervo Gemini 1.5 Flash Precios Base: Input: • $0.075 por 1M tokens (≤128K tokens) • $0.15 por 1M tokens (>128K tokens) Output: • $0.30 por 1M tokens (≤128K tokens) • $0.60 por 1M tokens (>128K tokens) Costo Estimado (550,000 páginas): Entrada: 897,325,000 tokens × $0.075/1M $67.30 Salida: 179,465,000 tokens × $0.30/1M $53.84 Total: $121.14 Gemini 2.0 Flash Precios Base: Input: • $0.10 por 1M tokens (todos los contextos)Output: • $0.40 por 1M tokens Costo Estimado (550,000 páginas): Entrada: 897,325,000 tokens × $0.10/1M $89.73 Salida: 179,465,000 tokens × $0.40/1M $71.79 Total: $161.52 Análisis Comparativo • El costo total de Gemini 1.5 Flash es $121.14 vs $161.52 de Gemini 2.0 Flash • Gemini 1.5 Flash es aproximadamente 25% más económico para este volumen de procesamiento • El ahorro total para el procesamiento de las 550,000 páginas sería de $40.38 • Los cálculos se basan en un promedio de 1,631.5 tokens por página con una estimación de salida del 20% Gemini 1.5 Flash recomendado por costo-beneficio "
  },
  {
    path: "/reportes/reporte16jun25",
    title: "Reporte 16 Junio 2025",
    content: "Implementación de Modelo de Red Neuronal para Clasificación de Páginas - 16 Junio 2025 Modelo de Red Neuronal para Clasificación de Páginas El Camino al Éxito: De 200 a 1000 Páginas Nuestro primer intento fue con 200 páginas, pero nos encontramos con dos problemas importantes: 1. Desbalanceo de Datos: • Teníamos muy pocas páginas de cada tipo • Por ejemplo: 50 páginas sin nada, 50 solo texto, etc. • Esto hacía que el modelo no aprendiera bien 2. Cantidad Insuficiente: • Investigamos y descubrimos que los grandes modelos • utilizan más de 60,000 imágenes para entrenar • Nuestras 200 páginas eran muy pocas La solución fue doble: 1. Más Datos: • Clasificamos 800 páginas adicionales • Llegamos a un total de 1,000 páginas 2. Balanceo Inteligente: • Usamos TensorFlow para crear 'imágenes sintéticas' • Estas son variaciones de las imágenes existentes • Ayuda a tener más ejemplos sin necesidad de más trabajo manual 3. Modelo Optimizado: • En lugar de crear nuestra red desde cero • Usamos EfficientNetB0, un modelo probado y optimizado • Especializado en clasificación de imágenes Este proceso de mejora continua nos llevó de un modelo con resultados mediocres a uno con una precisión del 94%, demostrando que la calidad y cantidad de datos son fundamentales para el éxito de la inteligencia artificial. Categorías de Clasificación El modelo puede clasificar las páginas en 4 categorías diferentes: • Página sin contenido • Página con texto e imagen • Página solo con texto • Página solo con imagen ¿Cómo aprende el modelo? El modelo 've' cientos de ejemplos y ajusta sus parámetros internos para distinguir entre las diferentes categorías. Utiliza una arquitectura llamada EfficientNetB0, que es muy eficiente para analizar imágenes. Además, durante el entrenamiento, el modelo se evalúa constantemente con datos que no ha visto antes (validación), para asegurarnos de que realmente está aprendiendo y no solo memorizando. Resultados del Entrenamiento El modelo alcanzó un excelente rendimiento, logrando una precisión general del 94%. A continuación se muestran algunos de los resultados visuales del entrenamiento: Las gráficas muestran cómo el modelo mejora su precisión y reduce el error con cada ciclo de aprendizaje. La matriz de confusión nos permite ver en qué categorías acierta más y dónde se pueden hacer mejoras. Partes Importantes del Código El código está organizado en varias partes clave: 1. Clase ClasificadorPaginasMejorado: • Es el corazón del sistema • Maneja todo el proceso de clasificación • Configura el tamaño de las imágenes (224x224 píxeles) • Define las 4 categorías posibles 2. optimizar_imagen(ruta_imagen): • Prepara las imágenes para el modelo • Las redimensiona al tamaño correcto • Asegura que estén en formato RGB • Normaliza los valores de los píxeles 3. cargar_datos(): • Lee el archivo Excel con las etiquetas • Procesa cada imagen y su categoría • Crea los arrays de entrenamiento • Muestra estadísticas de las clases 4. balancear_datos(X, y): • Asegura que todas las categorías tengan suficientes ejemplos • Crea nuevas imágenes variando las existentes • Mejora el aprendizaje del modelo 5. crear_modelo_mejorado(num_clases): • Construye la red neuronal • Usa EfficientNetB0 como base • Agrega capas para clasificación • Configura el aprendizaje 6. entrenar_modelo(X, y): • Entrena el modelo con los datos • Monitorea el progreso • Guarda el mejor modelo • Genera gráficas de rendimiento 7. predecir_imagen(ruta_imagen): • Analiza nuevas imágenes • Devuelve la categoría y la confianza • Usa el modelo entrenado Cada parte del código trabaja en conjunto para crear un sistema completo de clasificación de imágenes, desde la preparación de los datos hasta la predicción final. Beneficios Implementados • Automatización del proceso de clasificación de página • Reducción significativa del tiempo de procesamiento • Alta precisión en la identificación de contenido • Sistema escalable para grandes volúmenes de documentos"
  },
  {
    path: "/busqueda-semantica/amazon-rds",
    title: "Amazon RDS",
    content: "Amazon RDS (Servicio de Base de Datos Relacional) MySQL Cloud Escalable Seguro Base de Datos en la Nube Servicio de base de datos completamente administrado por Amazon Accesible desde cualquier lugar con conexión a internet Ideal para desarrollo y pruebas sin necesidad de infraestructura local Perfecta para colaboración en equipo y desarrollo distribuido Ventajas para la Biblioteca Digital Almacenamiento seguro de datos bibliográficos Fácil escalabilidad según crezca la biblioteca Respaldos automáticos de la información Alta disponibilidad y rendimiento consistente"
  },
  {
    path: "/busqueda-semantica/servicio-barpe",
    title: "Servicio Barpe",
    content: "Servicio BARPE (Procesamiento de Datos Bibliográficos) JSON API Biblioteca Digital Búsqueda Semántica El Servicio BARPE es una herramienta especializada que prepara y organiza la información de los libros de la biblioteca digital para realizar búsquedas inteligentes. Este servicio actúa como un bibliotecario digital que procesa y cataloga cada libro de manera sistemática. Extracción de Datos Recopilación automática de información de cada libro Extracción de metadatos como título, autor y categoría Procesamiento libro por libro de manera sistemática Generación de identificadores únicos para cada obra Estructura de Datos Organización de información en formato JSON estandarizado Almacenamiento de datos clave como título, autor y categoría Registro del año y mes de edición para referencia histórica Vinculación con archivos PDF originales mediante rutas seguras Preparación para Búsqueda Semántica Procesamiento del contenido para búsquedas inteligentes Identificación y descripción detallada de cada libro Transcripción de contenido para análisis semántico Optimización para encontrar información relevante más allá de coincidencias exactas Estructura de Datos JSON:" 
  },
  {
    path: "/knowledge-graphs",
    title: "Knowledge Graph",
    content: "Implementación de grafos de conocimiento en Barpe para representar relaciones semánticas entre conceptos, entidades y documentos."
  },
  {
    path: "/barpeAI",
    title: "Barpe AI",
    content: "Sistema de inteligencia artificial integrado en Barpe, incluyendo capacidades de procesamiento de lenguaje natural y análisis semántico."
  },
  {
    path: "/objectives",
    title: "Objective Scope",
    content: "Alcance y objetivos del proyecto Barpe, incluyendo metas específicas, entregables y criterios de éxito del sistema de biblioteca digital."
  },
  {
    path: "/data-process",
    title: "Data Process",
    content: "Procesamiento de datos en el sistema Barpe, incluyendo limpieza, transformación y preparación de información para análisis y búsqueda."
  },
  {
    path: "/implementacion/gemini",
    title: "Gemini",
    content: "Integración del modelo Gemini de Google en el sistema Barpe para tareas de procesamiento de lenguaje natural y generación de contenido."
  },
  {
    path: "/knowledge-graphs/zepgraphiti",
    title: "Zep Graphiti",
    content: "Herramienta Zep Graphiti para la creación y gestión de grafos de conocimiento en el contexto del proyecto Barpe."
  },
  {
    path: "/embeddings/anthropic",
    title: "Anthropic Embedding",
    content: "Utilización de modelos de embeddings de Anthropic en el sistema Barpe para generar representaciones vectoriales de texto de alta calidad."
  },
  {
    path: "/implementacion/mistral",
    title: "Mistral",
    content: "Implementación del modelo Mistral en el sistema Barpe para tareas de procesamiento de lenguaje natural y análisis semántico."
  },
  {
    path: "/implementacion/mistral-tuning-prompts",
    title: "Mistral Tuning Prompts",
    content: "Afinación de prompts para el modelo Mistral en el contexto de Barpe, optimizando las consultas para obtener mejores resultados."
  },
  {
    path: "/implementacion/mistral-gemini",
    title: "Mistral Gemini",
    content: "Comparación e integración de los modelos Mistral y Gemini en el sistema Barpe, evaluando sus capacidades y aplicaciones específicas."
  },
  {
    path: "/knowledge-graphs/integracion",
    title: "Knowledge Graph Integración",
    content: "Proceso de integración de grafos de conocimiento con el sistema principal de Barpe, incluyendo APIs, bases de datos y flujos de datos."
  },
  {
    path: "/reporte-ejecutivo",
    title: "Reporte Ejecutivo",
    content: "Reporte ejecutivo del proyecto Barpe, incluyendo resumen de logros, métricas clave y recomendaciones estratégicas."
  },
  {
    path: "/cohere-costos",
    title: "Cohere Costos",
    content: "Análisis de costos asociados con el uso de Cohere en el proyecto Barpe, incluyendo optimización de recursos y estrategias de reducción de gastos."
  },
  {
    path: "/valor-agregado",
    title: "Valor Agregado",
    content: "Análisis del valor agregado que proporciona el sistema Barpe, incluyendo beneficios para usuarios, eficiencia operativa y ventajas competitivas."
  },
  {
    path: "/identificacion-imagenes/problema",
    title: "Identificación de Imágenes - Problema",
    content: "Identificación y análisis de problemas relacionados con el reconocimiento e identificación de imágenes en el sistema Barpe."
  },
  {
    path: "/identificacion-imagenes/proceso",
    title: "Identificación de Imágenes - Proceso",
    content: "Proceso de identificación y clasificación de imágenes en el sistema Barpe, incluyendo algoritmos de visión por computadora y machine learning."
  },
  {
    path: "/descripcion/problema",
    title: "Descripción - Problema",
    content: "Descripción detallada de los problemas identificados en el sistema Barpe, incluyendo causas raíz, impacto y áreas de mejora."
  },
  {
    path: "/descripcion/proceso",
    title: "Descripción - Proceso",
    content: "Descripción de los procesos implementados en el sistema Barpe, incluyendo flujos de trabajo, metodologías y mejores prácticas."
  },
  {
    path: "/calidad-descripciones/problema",
    title: "Calidad de Descripciones - Problema",
    content: "Análisis de problemas relacionados con la calidad de las descripciones generadas automáticamente en el sistema Barpe."
  },
  {
    path: "/calidad-descripciones/proceso",
    title: "Calidad de Descripciones - Proceso",
    content: "Proceso de evaluación y mejora de la calidad de las descripciones generadas por el sistema Barpe, incluyendo métricas y validación."
  },
  {
    path: "/busqueda-semantica/problema",
    title: "Búsqueda Semántica - Problema",
    content: "Transformando la Biblioteca Digital con Búsqueda Semántica ¿Qué queremos lograr? Nuestro objetivo es implementar un sistema avanzado de búsqueda semántica que permita a los usuarios encontrar información relevante de manera intuitiva y precisa, superando las limitaciones de los sistemas de búsqueda tradicionales basados en coincidencias exactas de palabras. Buscamos convertir nuestras transcripciones y descripciones en representaciones vectoriales (embeddings) que capturen el significado semántico del contenido, permitiendo búsquedas basadas en el contexto y la intención del usuario. ¿Qué son los Embeddings? Los embeddings son representaciones numéricas (vectores) de textos que capturan su significado semántico. A diferencia de las palabras clave tradicionales, los embeddings permiten que el sistema comprenda el contexto y las relaciones entre conceptos. Características principales: • Capturan el significado y contexto, no solo palabras específicas • Permiten identificar similitudes semánticas entre textos diferentes • Facilitan búsquedas por conceptos, incluso cuando se utilizan términos distintos • Posibilitan la comprensión de intenciones y relaciones implícitas Almacenamiento Vectorial Una vez generados los embeddings, necesitamos almacenarlos eficientemente en bases de datos vectoriales especializadas que permitan: • Búsquedas por similitud semántica en tiempo real • Escalabilidad para manejar grandes volúmenes de datos • Consultas optimizadas basadas en la proximidad vectorial • Integración con metadatos para filtrado avanzado Este enfoque revoluciona la forma en que los usuarios interactúan con nuestra biblioteca digital, ofreciendo resultados relevantes incluso cuando las palabras de búsqueda no coinciden exactamente con el contenido, pero sí con su significado o intención. Ventajas de la Búsqueda Semántica Implementar este sistema nos permitirá: • Mejorar significativamente la precisión de los resultados de búsqueda • Reducir el tiempo que los usuarios dedican a encontrar información relevante • Descubrir conexiones entre textos que los sistemas tradicionales no detectarían • Ofrecer una experiencia de usuario más natural e intuitiva • Superar las limitaciones del OCR mediante la comprensión del contexto"
  },
  {
    path: "/busqueda-semantica/embeddings",
    title: "Búsqueda Semántica - Embeddings",
    content: "Cohere: Nuestra Elección PrincipalDespués de evaluar diversas opciones, seleccionamos Cohere como nuestra tecnología principal para la generación de embeddings por su excelente equilibrio entre precisión, rendimiento y costo. Alto Rendimiento Multilingüe Escalable API y Servicios de Cohere Cohere proporciona una API robusta y fácil de implementar para la generación de embeddings, permitiéndonos transformar texto en vectores numéricos de alta calidad. • API REST simple y bien documentada • Soporte para múltiples modelos de embeddings • Procesamiento por lotes eficiente • SDKs disponibles para diversos lenguajes de programación Rendimiento y Capacidades Los modelos de Cohere ofrecen un excelente equilibrio entre rendimiento y precisión, destacando en múltiples aspectos: • Vectores de 384 dimensiones, optimizados para representación compacta pero efectiva • Procesamiento rápido para aplicaciones en tiempo real • Soporte multilingüe robusto en más de 100 idiomas • Alta precisión en la captura de relaciones semánticas Otras Tecnologías Evaluadas Durante nuestra fase de investigación, también evaluamos: Anthropic: Ofrece modelos avanzados con alta precisión, pero con costos más elevados para nuestro volumen de datos. OpenAI Embeddings: Excelente calidad pero orientado a usos más generales que nuestras necesidades específicas de biblioteca digital. Modelos Open Source: Alternativas como Sentence-BERT que ofrecen flexibilidad pero requieren mayor infraestructura propia. Tras un análisis comparativo exhaustivo, Cohere demostró ser la opción más adecuada para nuestras necesidades específicas, ofreciendo el mejor equilibrio entre precisión, velocidad y costo. Análisis de Costos Para nuestra biblioteca digital BARPE con aproximadamente 3,254 libros y 53,840 páginas, realizamos un análisis detallado de costos: • Precio de Cohere: $0.10 por millón de tokens para embeddings • Estimación de tokens por página: ~500 tokens • Costo total para toda la biblioteca: Optimizado mediante estrategias de chunking inteligente • Costo por libro: Considerablemente menor en comparación con alternativas Implementamos estrategias de optimización como chunking inteligente, procesamiento por lotes y embeddings incrementales para reducir costos manteniendo la calidad."
  },
  {
    path: "/busqueda-semantica/vectores-almacenamiento",
    title: "Búsqueda Semántica - Vectores Almacenamiento",
    content: "¿Qué es Pinecone? Pinecone es una base de datos vectorial especializada, diseñada específicamente para almacenar, gestionar y buscar eficientemente grandes colecciones de embeddings vectoriales. Esta tecnología nos permite realizar búsquedas semánticas de alta velocidad, encontrando los vectores más similares a una consulta en cuestión de milisegundos, incluso con millones de registros. Alta Velocida Escalable Serverless Estructura Organizativa Nuestra implementación de Pinecone está estructurada en diferentes niveles para optimizar la gestión y recuperación de información: 1. Índices Es como crear diferentes salas en nuestra biblioteca. Cada sala (índice) está diseñada para guardar un tipo específico de información. En nuestro caso, existe un índice general para almacenar todo el contenido de la biblioteca (barpe-library). 2. Namespaces Dentro de cada índice, organizamos los datos en namespaces según el tipo de contenido: • DOCS: Para documentos generales • Book: Para libros completos • Literature: Para contenido literario • Article: Para artículos académicos • Book Chapter: Para capítulos individuales • Dataset: Para conjuntos de datos • Learning Object: Para materiales educativos 3. Vectores y Metadatos Cada registro en Pinecone consta de tres componentes principales: • ID único: Identificador para cada fragmento de texto • Vector: El embedding generado por Cohere • Metadatos: Información adicional como título, autor, página, etc. Estrategias de Indexación Para optimizar el rendimiento y la precisión de nuestras búsquedas, implementamos varias estrategias clave: Chunking Inteligente Dividimos el contenido en unidades semánticas significativas (párrafos o secciones) en lugar de páginas completas. Esto proporciona un mejor equilibrio entre contexto semántico y granularidad. Metadatos Enriquecidos Asociamos cada vector con metadatos detallados que permiten filtrado avanzado durante las búsquedas, combinando así la potencia de las búsquedas semánticas con filtros tradicionales. Índices Optimizados Configuramos los índices con dimensionalidad adecuada (384 dimensiones) y métrica de similitud optimizada (coseno) para nuestro caso de uso específico. Rendimiento y Escalabilidad Pinecone ofrece características excepcionales de rendimiento que son cruciales para nuestra biblioteca digital: • Búsquedas en milisegundos incluso con millones de vectores • Escalabilidad automática para adaptarse a volúmenes crecientes de datos • Arquitectura serverless que elimina la necesidad de gestionar infraestructura • Alta disponibilidad con redundancia geográfica Con nuestra colección de más de 50,000 páginas de contenido, estas características nos permiten mantener tiempos de respuesta consistentemente rápidos sin comprometer la calidad de los resultados. Seguridad y Gestión La implementación incluye medidas robustas para proteger y gestionar eficientemente nuestros datos: • Autenticación segura mediante API keys • Cifrado de datos en tránsito y en reposo • Herramientas de monitoreo y diagnóstico • Capacidad de respaldo y recuperación Nuestra arquitectura permite operaciones administrativas como limpiar namespaces específicos, verificar estadísticas de vectores y gestionar el ciclo de vida de los índices de manera eficiente."
  },
  {
    path: "/busqueda-semantica/proceso",
    title: "Búsqueda Semántica - Proceso",
    content: "Arquitectura General Texto Original Libros y Documentos Cohere API Generación de Embeddings Pinecone DB Almacenamiento y Búsqueda Reranking Refinamiento de Resultados Consulta Usuario Búsqueda en lenguaje natural Embedding de Consulta Transformación de la consulta Resultados Finales Respuestas precisas al usuario El diagrama muestra el flujo completo desde la ingestión de datos hasta la entrega de resultados. Los textos se procesan con Cohere para generar embeddings, se almacenan en Pinecone, y las consultas siguen un camino similar antes de ser refinadas mediante reranking. Optimización de Consultas Para garantizar resultados óptimos, implementamos varias técnicas de optimización de consultas: 1. Preprocesamiento de Consultas Antes de convertir la consulta en embeddings, aplicamos técnicas de normalización y expansión para mejorar la captura de la intención del usuario: • Eliminación de palabras vacías cuando es apropiado • Reconocimiento de entidades clave • Expansión semántica para incluir conceptos relacionados • Corrección ortográfica y normalización de texto 2. Parámetros de Búsqueda Optimizados Ajustamos cuidadosamente los parámetros de búsqueda en Pinecone para equilibrar precisión y amplitud: • Top-k: Recuperamos inicialmente entre 20-50 resultados candidatos • Umbrales de similitud adaptables según el contexto • Filtrado por metadatos relevantes (género, autor, época) • Búsqueda híbrida combinando similitud vectorial y filtros tradicionales Reranking de Resultados El reranking es una fase crucial que mejora significativamente la precisión de los resultados finales: Modelo de Reranking Utilizamos un modelo especializado que analiza en profundidad la relación entre la consulta y cada resultado candidato: • Evaluación de relevancia contexto-específica • Análisis de concordancia semántica a nivel de párrafo • Consideración de factores como autoridad, recencia y completitud • Penalización de resultados duplicados o redundantes Beneficios del Reranking Esta fase adicional proporciona mejoras sustanciales: • Incremento de precisión del 15-20% en pruebas comparativas • Mejor ordenamiento de resultados según relevancia real • Reducción de falsos positivos • Mayor satisfacción del usuario con los primeros resultados Evaluación de Precisión Establecimos un riguroso sistema de evaluación continua para medir y mejorar el rendimiento: Métricas Clave • Precisión@K: Mide la relevancia de los primeros K resultados • MRR (Mean Reciprocal Rank): Evalúa la posición del primer resultado relevante • NDCG (Normalized Discounted Cumulative Gain): Mide la calidad del ranking • Tiempo de respuesta: Garantizamos resultados en menos de 500ms Resultados Obtenidos Nuestro sistema ha demostrado excelente rendimiento en comparación con métodos tradicionales: • Mejora del 83% en precisión respecto a búsquedas por palabras clave • 95% de consultas resueltas en los primeros 3 resultados • Capacidad de encontrar información relevante incluso con consultas ambiguas • Alta satisfacción de usuarios en pruebas de usabilidad (4.8/5)"
  },
  {
    path: "/ocr-core/antecedentes",
    title: "OCR Core - Antecedentes",
    content: "En la versión original de BARPE, los libros ya habían sido procesados con una herramienta de OCR de código abierto, llamada Tesseract. A pesar de ello,esta herramienta presentaba resultados con caracteres extraños, palabras erróneas y símbolos sin relación alguna con los textos. Entre los principales problemas identificados en los textos procesados con Tesseract se encontraban: Errores de reconocimiento de caracteres: Sustitución de letras por símbolos o números similares en forma. Pérdida de formato: Incapacidad para mantener la estructura original de columnas, párrafos y secciones. Inconsistencia en la calidad: Resultados variables dependiendo de la calidad de la imagen original. Dificultad con tipografías específicas: Problemas al procesar fuentes poco comunes o estilizadas."
  },
  {
    path: "/ocr-core/busqueda-soluciones",
    title: "OCR Core - Búsqueda de Soluciones",
    content: "Se empezaron a buscar nuevas alternativas para obtener un nuevo texto acorde al contenido y sobre todo limpio. Por medio de investigaciones encontramos varias alternativas de procesamiento óptico como Notable y demás, pero hubo una que entregaba resultados bastante prometedores, llegando a tener una efectividad del 90%. La búsqueda de soluciones más eficientes para el OCR se centró en herramientas comerciales que ofrecieran mayor precisión y capacidad para manejar documentos complejos. Entre las alternativas evaluadas se encontraban: Notable PDF: Una plataforma en línea que ofrece capacidades de OCR, pero con limitaciones en cuanto al procesamiento por lotes y personalización. Adobe Acrobat Pro: Solución robusta pero no cuenta con servicio de API, además de sus costos elevados de licenciamiento para el volumen de documentos a procesar. Microsoft Azure Computer Vision: Servicio de reconocimiento óptico de caracteres con capacidades avanzadas pero no cumplía con la calidad requerida para el procesamiento de los documentos de BARPE. ABBYY OCR: Destacó por su alta precisión y capacidades como reconocimiento multilingüe. Sin embargo, no se implementó debido a sus costos elevados. Esta evaluación financiera llevó a la exploración de alternativas más rentables, lo que eventualmente condujo al equipo a considerar soluciones basadas en inteligencia artificial, aprovechando los avances recientes en el campo del procesamiento de lenguaje natural y visión por computadora."
  },
  {
    path: "/ocr-core/modelos-ia",
    title: "OCR Core - Modelos IA",
    content: "Modelos de inteligencia artificial utilizadosDurante el proyecto se han probado diversos modelos de IA para el procesamiento OCR, buscando la máxima efectividad en la extracción de texto de documentos. Nota sobre la evolución del proyecto En las etapas iniciales del proyecto solamente se contemplaron modelos de OpenAI para las pruebas de OCR. Gemini no se había considerado inicialmente en el momento de arranque, y se incorporó posteriormente tras evaluar los primeros resultados. DeepSeek no formaba parte del análisis inicial debido a que su lanzamiento no fue hasta 2025, siendo incluido en una fase avanzada donde demostró un rendimiento excepcional. OpenAI GPT-3.5 GPT-3.5 Mini GPT-4o Mini GPT-4o DeepSeek DeepSeek V3 Gemini Flash 1.5 Flash 2.0 Comparativas Detalladas Criterios de Evaluación: Integridad (Int) Evalúa qué tan fiel es el contenido transcrito respecto al texto original, considerando precisión en palabras, números y signos. Estructura (Est) Mide si el texto se transcribió en el formato deseado, manteniendo la organización y disposición requerida. Orden (Ord) Evalúa si se respetó la secuencia correcta del texto original en la transcripción final. DeepSeek V3 Mejor rendimiento general (97.9%), destacando en integridad (9.87) y estructura (10). Limitaciones en implementación de API. Gemini Flash 1.5 Excelente rendimiento (95.9%), con estructura perfecta (10) y alta integridad (9.68). Flash 2.0 presenta problemas con formato de guiones para búsquedas semánticas. OpenAI GPT-4o Rendimiento inferior (88.9%), mejor en orden (9.2) pero variable en integridad (8.48). Mejora respecto a versiones anteriores (GPT-3.5) pero sigue siendo insuficiente."
  },
  {
    path: "/ocr-core/entrenamiento",
    title: "OCR Core - Entrenamiento",
    content: "Necesidad de entrenamiento En las pruebas iniciales, los modelos de OpenAI mostraban una eficacia limitada del 75% para OCR. Para incrementar este porcentaje fue necesario implementar la función de fine-tuning (entrenamiento específico), lo que permitió alcanzar niveles de precisión del 90-95%. Mejora en la precisión mediante entrenamiento Sin entrenamiento 75% Precisión inicial Con entrenamiento 90-95% Precisión mejorada El proceso de fine-tuning consistió en tres aspectos fundamentales: Integridad Instrucciones para transcribir fielmente el texto original sin omitir o añadir contenido. Estructura Directrices sobre cómo mantener la disposición visual del texto, incluyendo párrafos y formatos. Orden Orientación sobre la secuencia correcta de lectura, especialmente en documentos con elementos no lineales. Tabla de entrenamiento de ejemplo: Esta tabla contiene ejemplos de prompts e imágenes que se utilizaron para entrenar al modelo, con pares de imagen-texto ideales que sirvieron como objetivo para el aprendizaje. Resultados y mejores prácticas identificadas: Ejemplos representativos Seleccionar páginas con diversos desafíos: columnas múltiples, tablas, notas al pie, imágenes intercaladas. Pares imagen-texto ideales Generar transcripciones perfectas manualmente para cada imagen seleccionada como objetivo. Prompts específicos Diseñar instrucciones detalladas que guíen al modelo sobre diferentes aspectos de la transcripción. Iteración continua Realizar múltiples ciclos de entrenamiento, evaluación y ajuste de prompts y ejemplos. Debido al tamaño del proyecto y gran rango de error en sus tareas de transcripción e identificación, la posibilidad de entrenamiento visual acompañado de imágenes ayudó bastante en aumentar su porcentaje de eficiencia."
  },
  {
    path: "/identificacion-imagenes/problema/desafios",
    title: "Identificación de Imágenes - Problema - Desafíos",
    content: "Obstáculos en la Implementación Durante la implementación del sistema de clasificación mencionado anteriormente, identificamos varios desafíos que requerían soluciones más sofisticadas: 'Aproximadamente un 18% de las páginas fueron clasificadas incorrectamente durante las pruebas iniciales, lo que nos obligó a refinar el sistema.' Falsos positivos con marcas de agua: Páginas que solo contenían marcas de agua eran clasificadas como páginas con imágenes relevantes. Elementos decorativos confundidos: Ornamentos tipográficos, filetes y viñetas en libros antiguos clasificados incorrectamente. Deterioro del papel: Manchas, amarilleamiento o defectos interpretados como elementos visuales. Inconsistencia en la digitalización: Variaciones en la calidad de escaneado que afectaban la precisión del análisis. Textos ilustrados: Letras capitulares decoradas y elementos híbridos texto-imagen que generaban confusión. El reto principal era encontrar un equilibrio: ser lo suficientemente sensible para detectar imágenes relevantes, pero también específico para evitar falsos positivos que consumirían recursos innecesariamente."
  },
  {
    path: "/identificacion-imagenes/problema/descripcion",
    title: "Identificación de Imágenes - Problema - Descripción",
    content: "El Desafío Principal El problema central que enfrentamos fue la necesidad de generar descripciones de imágenes, símbolos e ilustraciones presentes en las páginas de los libros. Sin embargo, resultaba ineficiente procesar todas las páginas indiscriminadamente, ya que no todas contenían elementos visuales. Era necesario desarrollar un sistema de clasificación que identificara específicamente qué páginas contenían imágenes relevantes, para optimizar recursos y enfocar el procesamiento solo donde fuera necesario. Tampoco se podian ignorar los otros aspectos críticos: Volumen: El acervo de BARPE incluye cientos de miles de páginas. Diversidad: Libros con diferentes diseños, antigüedad y calidades de impresión. Eficiencia: Generar descripciones consume significativamente más recursos computacionales. Necesitábamos un clasificador que detectara imágenes relevantes pero ignorara elementos decorativos menores, marcas de agua y otros elementos visuales no significativos."
  },
  {
    path: "/identificacion-imagenes/problema/metodos",
    title: "Identificación de Imágenes - Problema - Métodos",
    content: "Primeros Enfoques: Métodos de Identificación Una vez identificado el problema principal, se procedió a implementar una solución inicial. Se desarrolló un prompt especializado para analizar las páginas y determinar la presencia de imágenes, símbolos o ilustraciones. Este enfoque permitía: Clasificación binaria: identificar si una página contiene o no elementos visuales Procesamiento por lotes: analizar grandes volúmenes de páginas El método de identificación se basó en la utilización de modelos de visión artificial capaces de analizar el contenido visual de las páginas digitalizadas. La implementación técnica consistió en: Preprocesamiento de imágenes: Normalización y mejora de la calidad de las páginas escaneadas para facilitar el análisis. Sistema de clasificación binaria: Implementación de un método de decisión basado en umbrales de confianza para determinar la presencia de imágenes relevantes. El prompt principal utilizado para esta tarea fue diseñado con la siguiente estructura: Este enfoque permitió optimizar el procesamiento posterior, asegurando que los recursos computacionales más intensivos (generación de descripciones detalladas) se utilizaran exclusivamente en las páginas donde realmente aportarían valor informativo adicional."
  },
  {
    path: "/identificacion-imagenes/proceso/investigacion",
    title: "Identificación de Imágenes - Proceso - Investigación",
    content: "Investigación y Análisis Tras identificar los desafíos, investigamos las mejores prácticas para la identificación visual en documentos históricos, centrándonos en: Análisis de casos: Revisión de páginas con errores para entender los patrones de falla. Consultas a modelos de IA: Obtención de recomendaciones para mejorar la clasificación. Principales hallazgos: • Conjunto de datos balanceado: Se determinó que un conjunto ideal debería contener 75 páginas con imágenes y 75 sin imágenes para un entrenamiento óptimo. • Necesidad de ejemplos negativos claros (marcas de agua, elementos decorativos). • Ventaja de modelos de visión especializados sobre modelos generales para esta tarea. El análisis reveló tres patrones clave de fallos: Tamaño: Los elementos pequeños solían ser falsos positivos. Ubicación: Elementos en márgenes tendían a ser decorativos. Repetición: Elementos idénticos en múltiples páginas generalmente eran marcas de agua. Estos hallazgos fueron fundamentales para definir criterios precisos de identificación de imágenes relevantes"
  },
  {
    path: "/identificacion-imagenes/proceso/resultados",
    title: "Identificación de Imágenes - Proceso - Resultados",
    content: "Resultados Obtenidos Con la implementación del entrenamiento balanceado y las técnicas de ajuste optimizadas, los resultados mejoraron significativamente: 95% de eficiencia en la identificación correcta de páginas con imágenes El análisis detallado de los resultados reveló mejoras sustanciales en todos los aspectos de la identificación: Reducción de falsos positivos: De un 18% inicial a menos del 4%, principalmente eliminando la confusión con marcas de agua. Tasa de falsos negativos: Inferior al 2%, asegurando que prácticamente todas las imágenes relevantes eran detectadas correctamente. Consistencia entre diferentes tipos de documentos: Rendimiento homogéneo independientemente de la época, estilo o calidad de digitalización del documento. Eficiencia computacional: El proceso de clasificación binaria resultó ser muy eficiente, permitiendo procesar grandes volúmenes de páginas con recursos limitados. Evolución hacia Gemini A pesar del éxito obtenido con el modelo entrenado, el equipo continuó explorando alternativas para mejorar aún más el sistema. Finalmente, se optó por utilizar el modelo Gemini, principalmente debido a que: • Gemini entregaba resultados similares o superiores a los esperados • No requería un entrenamiento previo específico • Ofrecía mayor flexibilidad para adaptarse a diversos tipos de documentos Las pruebas comparativas entre nuestro modelo entrenado específicamente y Gemini mostraron que este último ofrecía: Precisión ligeramente superior: Con una tasa de acierto del 97% frente al 95% de nuestro modelo entrenado. Mayor robustez ante casos extremos: Mejor capacidad para manejar documentos con muy baja calidad o características atípicas. Ventajas en términos de mantenimiento: Al ser un modelo de terceros en continua mejora, se beneficiaba de actualizaciones regulares sin esfuerzo adicional por nuestra parte. Esta decisión permitió optimizar recursos y tiempo, manteniendo e incluso mejorando la calidad de los resultados en la identificación de imágenes en los documentos procesados. El sistema final resultó altamente eficaz para alimentar el siguiente paso del proceso: la generación de descripciones detalladas para las imágenes identificadas. Conclusión del Proceso de Identificación de Imágenes Con este sistema implementado, pudimos avanzar al siguiente desafío del proyecto: desarrollar métodos efectivos para la generación de descripciones significativas a partir de las imágenes correctamente identificadas."
  },
  {
    path: "/identificacion-imagenes/proceso/tecnicas",
    title: "Identificación de Imágenes - Proceso - Técnicas",
    content: "Técnicas de Ajuste de Modelos Basándonos en la investigación previa, se optó por implementar un enfoque de entrenamiento con respuesta binaria, clasificando las páginas en dos categorías simples: • Con imagen: Páginas que contienen ilustraciones, diagramas o elementos visuales significativos • Sin imagen: Páginas que únicamente contienen texto o elementos decorativos no relevantes La estrategia de ajuste de modelos se basó en dos técnicas clave que permitieron mejorar significativamente la precisión del sistema: Enfoque de prompt tuning: En lugar de modificar la arquitectura interna de los modelos, se optimizaron cuidadosamente las instrucciones proporcionadas al modelo para mejorar su discriminación entre tipos de elementos visuales. Definición explícita de criterios: Se incluyeron instrucciones detalladas sobre qué considerar como 'elemento visual relevante' y qué excluir específicamente. Conjunto de Datos Balanceado Para garantizar un entrenamiento equilibrado, se preparó un compendio de datos proporcional que consistía en: • 75 páginas que claramente contenían imágenes significativas • 75 páginas que no contenían imágenes (solo texto o elementos no relevantes) Este conjunto balanceado incluía diversos casos de prueba para mejorar la robustez del modelo: Páginas con marcas de agua pero sin imágenes relevantes. Páginas con elementos decorativos que podrían confundirse con ilustraciones. Páginas con imágenes pequeñas pero relevantes. Páginas con múltiples imágenes de diferentes tamaños y posiciones."
  },
  {
    path: "/descripcion-problema/complicaciones",
    title: "Descripción Problema - Complicaciones",
    content: "Problema en el Flujo de Trabajo Como primer paso, se diseñó un prompt para la obtención de descripciones de imágenes en las páginas. Sin embargo, este presentó diferentes problemas en su implementación. El prompt operaba 'a ciegas', intentando describir elementos visuales sin información contextual suficiente sobre la cantidad, tipo y ubicación de las imágenes en cada página.Problemas Principales Identificados Omisión de Imágenes Se refiere a cuando no se describen algunas imágenes en páginas que contienen más de 1. Impacto: Pérdida de información visual importante para el usuario. Marcas de Agua Se refiere a descripciones de las marcas de agua ya vistas en pruebas anteriores. Impacto: Distracción con información irrelevante para el contenido. Descripciones Innecesarias Se refiere a aquellas descripciones de ilustraciones decorativas o de elementos que no aportan a la información. Impacto: Sobrecarga de información no relevante para el usuario. Divisiones Innecesarias Cuando 1 imagen se describe como si fueran 2. Impacto: Confusión en la interpretación del contenido (baja prioridad). Carencia de Información Específica Estos problemas se originaban porque nuestro sistema no proporcionaba: Tipo de Imágenes No se identificaba si eran gráficos, fotografías, diagramas, ilustraciones decorativas o marcas de agua. Cantidad de Imágenes No se cuantificaba el número exacto de elementos visuales presentes en cada página del documento. Ubicación Exacta No se determinaba la posición específica de cada imagen dentro de la página para su correcta referenciación. Relevancia Visual No se evaluaba la importancia de cada elemento visual en relación con el contenido del documento. Conclusión Estas limitaciones demostraron que el principal problema no estaba en la capacidad de identificar o describir, sino en la conexión entre ambos procesos. El sistema necesitaba un puente que transmitiera información contextual más rica entre las etapas de procesamiento."
  },
  {
    path: "/descripcion-problema/procesos-anteriores",
    title: "Descripción Problema - Procesos Anteriores",
    content: "Flujo de Trabajo Enfoque Secuencial Una vez lograda la correcta clasificación de páginas que contenían imágenes, el siguiente paso natural era generar descripciones detalladas de estos elementos visuales. El flujo de trabajo diseñado consistía en tomar únicamente las páginas previamente clasificadas como 'con imagen' y enviarlas a un proceso específicamente desarrollado para generar descripciones detalladas. Clasificación de páginas Filtrado de páginas con imágenes Generación de descripciones Sistema de Filtrado Selección de Páginas Relevantes La selección de páginas permitía un procesamiento selectivo y eficiente, enfocando los recursos computacionales únicamente en aquellas páginas que realmente contenían elementos visuales."
  },
  {
    path: "/descripcion-proceso/flujo",
    title: "Descripción Proceso - Flujo",
    content: "Entrenamiento para Múltiples Descripciones Tras identificar las limitaciones en la generación de descripciones, desarrollamos una solución basada en un entrenamiento especializado: mostrar a la IA la página completa y entrenarla para identificar y describir cada imagen individualmente. Este enfoque permitió que el sistema generara descripciones independientes para cada elemento visual presente en una misma página, resolviendo el problema de omisión de imágenes y mejorando la precisión descriptiva. Proceso de Entrenamiento Especializado Página con múltiples imágenes Identificación de cada imagen individual Generación de descripciones independientes Ejemplo de Entrenamiento Instrucción: 'Para una página con 3 imágenes diferentes, identifica cada una de ellas y genera una descripción independiente para cada elemento visual.' Este entrenamiento especializado permitió que la IA aprendiera a distinguir y procesar múltiples elementos visuales en una misma página, superando la limitación de generar una sola descripción general."
  },
  {
    path: "/descripcion-proceso/metodos",
    title: "Descripción Proceso - Métodos",
    content: "Métodos de Extracción de Características Se implementó una metodología de entrenamiento selectivo para la extracción precisa de características visuales, optimizando la respuesta del modelo para la cuantificación exacta de elementos gráficos relevantes y la discriminación efectiva de componentes decorativos no significativos en el contexto documental. Conjunto de Datos de Entrenamiento Para abordar estos problemas, se creó un conjunto de entrenamiento especializado con ejemplos proporcionales a los conflictos identificados. Este conjunto incluía: • Páginas con múltiples imágenes para corregir la omisión • Páginas con marcas de agua para entrenar su correcta ignorancia • Ejemplos que distinguían entre elementos decorativos y visuales significativos • Casos de imágenes complejas que podrían malinterpretarse como múltiples"
  },
  {
    path: "/descripcion-proceso/optimizacion",
    title: "Descripción Proceso - Optimización",
    content: "Optimización de Descripciones El proceso de entrenamiento permitió ajustar el modelo para generar descripciones más precisas y contextualmente relevantes: • Mayor cobertura: Capacidad para detectar y describir todas las imágenes significativas en una página • Filtrado inteligente: Discriminación efectiva entre elementos visuales relevantes y marcas de agua o decoraciones menores • Descripciones unificadas: Mejor manejo de imágenes complejas, evitando fragmentación innecesaria • Contextualización: Mayor capacidad para relacionar la imagen con su contexto histórico o cultural El refinamiento de este proceso de generación de descripciones se tradujo en un aumento significativo en la calidad y utilidad de la información extraída, mejorando directamente la experiencia del usuario final al interactuar con el contenido digitalizado. 'La clave para mejorar las descripciones no estaba solo en la tecnología utilizada, sino en comprender profundamente los tipos de errores que se presentaban y diseñar un entrenamiento específico para cada uno de ellos. Este enfoque personalizado nos permitió superar las limitaciones iniciales y ofrecer descripciones que realmente capturasen la esencia de los elementos visuales.' Conclusión del Proceso de Descripción de Imágenes Con estas optimizaciones implementadas, logramos establecer un sistema robusto para la descripción precisa y significativa de imágenes en documentos históricos, completando así el ciclo de procesamiento que comenzó con la identificación de imágenes y culminó con su descripción efectiva."
  },
  {
    path: "/descripcion-problema/limitaciones",
    title: "Descripción Problema - Limitaciones",
    content: "Limitaciones de la IA Durante nuestras pruebas, identificamos que los modelos de inteligencia artificial presentan limitaciones importantes al describir obras de arte e ilustraciones históricas: Interpretación errónea: En ocasiones, la IA interpreta incorrectamente elementos simbólicos o estilísticos propios de épocas históricas específicas. Inconsistencia en descripciones: Ante imágenes similares, puede generar descripciones con diferentes niveles de detalle o enfoque. Dificultad con características específicas: Elementos propios de libros antiguos como grabados, ilustraciones técnicas o decoraciones estilizadas son particularmente desafiantes. Estas limitaciones nos llevaron a reconocer que la inteligencia artificial, aunque poderosa, no es perfecta para la tarea de describir elementos visuales históricos con la precisión y contextualización que requieren los documentos académicos. Como resultado, decidimos explorar un enfoque de entrenamiento diferente que pudiera compensar estas deficiencias y aportar mayor valor para los usuarios finales."
  },
  {
    path: "/calidad-descripciones/problema/desafios",
    title: "Calidad de Descripciones - Problema - Desafíos",
    content: "Identificación de Desafíos Específicos Con los criterios de evaluación establecidos, identificamos los modelos de generación de descripciones que enfrentaban diversos desafíos al intentar capturar con precisión el contenido visual: Casos de obras artísticas Cuando la imagen correspondía a una obra de arte reconocible, el sistema debía ser capaz de: • Identificar al autor de la obra, si era evidente o conocido • Describir el estilo artístico (impresionismo, cubismo, etc.) • Contextualizar la obra en su período histórico Equilibrio descriptivo Para cualquier tipo de imagen, el sistema necesitaba lograr un equilibrio entre: • Describir con precisión los elementos visuales principales (personas, objetos, escenas) • Capturar detalles significativos (vestimenta, expresiones, símbolos) • Proporcionar contexto sin sobreinterpretar o añadir información no presente Estos desafíos técnicos se vieron amplificados por la diversidad del material procesado Complejidad del Material • Diversidad temporal: Imágenes de diferentes épocas, desde grabados antiguos hasta fotografías modernas • Variedad técnica: Múltiples técnicas artísticas y medios (óleo, grabado, acuarela, fotografía)  Calidad variable: Diferentes niveles de preservación y digitalización de las imágenes • Contexto cultural: Referencias históricas y culturales específicas que requieren conocimiento especializado La superación de estos desafíos requirió un enfoque multidisciplinario que combinaba tecnologías de procesamiento de imágenes con conocimiento experto en arte e historia, implementado a través de un proceso iterativo de entrenamiento y refinamiento."
  },
  {
    path: "/calidad-descripciones/problema/evaluacion",
    title: "Calidad de Descripciones - Problema - Evaluación",
    content: "Criterios de Evaluación: Punto de Partida Una vez superados los desafíos iniciales para identificar correctamente las imágenes y generar descripciones para ellas, surgió un nuevo nivel de complejidad relacionado con la calidad de dichas descripciones. El problema principal era garantizar que la descripción generada fuera 90% precisa a lo que se veía en la imagen. El criterio fundamental de evaluación se centraba en la precisión representativa: ¿capturaba la descripción todos los elementos relevantes de la imagen? Por ejemplo, si la ilustración correspondía a una pintura de un artista reconocido, la descripción debería incluir no solo los elementos visuales, sino también datos contextuales significativos como el nombre del pintor o el estilo artístico. Criterios Fundamentales de Evaluación • Precisión representativa: ¿Captura la descripción todos los elementos relevantes de la imagen con precisión? • Contextualización: ¿Incluye información relevante como autor, estilo o época cuando es apropiado? • Relevancia: ¿Se enfoca en los elementos verdaderamente importantes, omitiendo detalles irrelevantes? Metodología de Evaluación • Comparación directa: Contraste entre imagen original y descripción generada • Validación cruzada: Múltiples revisores para eliminar sesgos individuales • Retroalimentación iterativa: Proceso de mejora continua basado en hallazgos recurrentes Estos criterios permitieron establecer un marco sistemático para evaluar la calidad de las descripciones, identificar áreas de mejora y orientar el proceso de refinamiento del sistema de generación de descripciones."
  },
  {
    path: "/calidad-descripciones/problema/metricas",
    title: "Calidad de Descripciones - Problema - Métricas",
    content: "Establecimiento de Métricas Objetivas Tras identificar los criterios generales y los desafíos específicos, el siguiente paso fue establecer métricas concretas que permitieran evaluar la calidad de las descripciones generadas de manera objetiva y cuantificable: • Precisión factual: Porcentaje de elementos visuales principales correctamente identificados. • Integridad contextual: Capacidad para incluir información relevante sobre el autor, época o estilo. • Relevancia descriptiva: Acierto en determinar qué elementos merecían ser descritos y cuáles eran secundarios. • Utilidad informativa: Valor añadido de la descripción para comprender la imagen en su contexto. Estas métricas se aplicaban mediante evaluación manual y comparativa, enfrentando el desafío fundamental: lograr que las descripciones generadas proporcionaran una representación precisa y significativa del contenido visual, complementando así la experiencia del usuario con información relevante que pudiera no ser inmediatamente evidente."
  },
  {
    path: "/calidad-descripciones/proceso/iteraciones",
    title: "Calidad de Descripciones - Proceso - Iteraciones",
    content: "Ciclo de Refinamiento Progresivo El desarrollo de nuestro sistema de descripciones de calidad no fue un proceso lineal, sino un ciclo de mejora continua que nos permitió alcanzar niveles progresivamente mayores de calidad y precisión. Iteración 1: Establecimiento de Base La primera versión se centró en garantizar la correcta estructura básica de las descripciones. Mediante revisión manual y ajustes de ingeniería de prompts, logramos un 75% de descripciones correctamente estructuradas. Iteración 2: Refinamiento Final La segunda iteración incorporó la retroalimentación de expertos y usuarios reales, centrándose en agregar el valor contextual y cultural que necesitaban los usuarios. Esto elevó la utilidad percibida de las descripciones al 92%. Estructura Específica del Entrenamiento En nuestros entrenamientos, similares al visto anteriormente, incorporamos una mejora significativa: cada descripción debía incluir un título inicial, ya fuera generado específicamente en relación a la ilustración o tomado directamente del título original presente en la imagen. Además, se instruyó al modelo para describir de manera precisa los elementos presentes en cada imagen o ilustración, detallando características visuales, estilo artístico, vestimenta, gestos y el contexto histórico o cultural sugerido. Implementación Actual: Gemini Flash 1.5 Actualmente, hemos incorporado Gemini Flash 1.5 a nuestro sistema de generación de descripciones. Esta implementación ha mostrado resultados significativamente superiores, alcanzando una precisión en el rango del 90% al 95% en la generación de descripciones detalladas y contextualmente relevantes. La velocidad de procesamiento y la calidad de las descripciones generadas por este modelo avanzado han permitido mejorar notablemente la experiencia de los usuarios finales, consolidando así el sistema como una herramienta confiable para la accesibilidad de contenido visual en documentos históricos."
  },
  {
    path: "/calidad-descripciones/proceso/metodologia",
    title: "Calidad de Descripciones - Proceso - Metodología",
    content: "Implementación de Metodología Estructurada Para atender la problemática de calidad en las descripciones, aprovechamos el mismo proceso de entrenamiento mencionado anteriormente para la identificación de imágenes. Este enfoque no solo buscaba combatir los problemas ya identificados, sino también establecer una estructura clara y consistente en las respuestas generadas. Un elemento fundamental de la metodología fue la implementación de una estructura estandarizada para todas las descripciones, comenzando siempre con un título claramente definido, que podía ser: Estructura del Título • El título original que acompaña a la ilustración en el libro • Un título representativo generado específicamente para la imagen o ilustración cuando esta carecía de uno original Estructura de la Descripción • Identificación del tipo de elemento: Si es una pintura, fotografía, ilustración, grabado, etc. • Descripción del contenido principal: Personas, objetos, escenas o paisajes presentes en la imagen. • Elementos técnicos y estilísticos: Técnicas artísticas empleadas, estilo visual, uso del color o sombreado. • Contexto relevante: Información sobre el autor, época o significado cultural/histórico cuando fuera evidente o importante."
  },
  {
    path: "/calidad-descripciones/proceso/validacion",
    title: "Calidad de Descripciones - Proceso - Validación",
    content: "Proceso de Validación Sistemático El proceso de validación para las descripciones incorporó ciclos continuos de verificación y evaluación. La revisión constante de las descripciones permitió refinar progresivamente su calidad, aspecto crítico considerando su impacto directo en la experiencia de los usuarios finales. Implementamos un enfoque de validación en múltiples etapas Validación Interna El equipo de desarrollo realizó revisiones cruzadas de las descripciones generadas, verificando su precisión, coherencia y adherencia a la estructura definida. Se identificaron patrones comunes de error que sirvieron para refinar el modelo."
  },
  {
    path: "/busqueda-semantica/issues-soluciones",
    title: "Búsqueda Semántica - Issues y Soluciones",
    content: "Issues y Soluciones en Búsqueda Semántica Cohere Pinecone Reranking Resumen de problemas y soluciones en el sistema de búsqueda vectorial Este documento presenta los principales desafíos encontrados en nuestro sistema de búsqueda vectorial y las soluciones implementadas para mejorar la relevancia y calidad de los resultados. Problemas identificados • Resultados irrelevantes con alta puntuación: El sistema estaba devolviendo resultados con textos como 'La imagen proporcionada no contiene texto legible' con puntuaciones más altas que resultados contextualmente relevantes. • Filtrado insuficiente: No se estaban filtrando adecuadamente los resultados que no contenían información útil. • Errores con el modelo de reranking: Los intentos de usar modelos específicos de reranking de Cohere (rerank-multilingual-v2.0 y rerank-english-v2.0) generaban errores 404 porque estos modelos no estaban disponibles en la cuenta. Soluciones implementadas 1. Filtrado mejorado de resultados irrelevantes: • Se implementó un filtrado más agresivo que elimina resultados con frases como 'no contiene texto', 'sin texto', 'texto ilegible', etc. • Se añadió un filtro para textos muy cortos (menos de 10 caracteres). 2. Aumento del número de resultados iniciales: • Se multiplicó por 10 el número de resultados solicitados inicialmente para compensar los que serán filtrados. • Esto asegura que después del filtrado aún tengamos suficientes resultados relevantes. 3. Desactivación temporal del reranking: • Se desactivó el reranking semántico que causaba errores. • Se dejó el código preparado para futuros intentos con diferentes modelos. 4. Ordenamiento consistente: • Se aseguró que los resultados siempre se ordenen por puntuación después del filtrado. • Se implementó la limpieza de campos temporales utilizados durante el procesamiento. 5. Procesamiento unificado para búsquedas en múltiples namespaces: • Se mejoró el método para buscar en todos los namespaces, recolectando todos los resultados primero y luego aplicando el filtrado y ordenamiento. Resultado final El sistema ahora filtra correctamente los resultados irrelevantes y devuelve resultados más contextuales y relevantes para las consultas de los usuarios, sin generar errores. La estructura del código permite activar fácilmente el reranking en el futuro si se obtiene acceso a los modelos adecuados."
  }
];

const SearchBarNavbar = ({ items, isNavbar = false }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [siteContent, setSiteContent] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const searchInputRef = useRef(null);
  const debounceTimeoutRef = useRef(null);
  const { darkMode } = useContext(ThemeContext);

  // Extraer contenido de todas las páginas disponibles
  useEffect(() => {
    const extractPageContent = () => {
      const pages = [];
      
      // Obtener todas las rutas de la aplicación
      const routes = [
        '/presentacion', '/antecedente', '/objective-scope', '/descripcion-problema',
        '/descripcion-proceso', '/busqueda-semantica', '/embeddings', '/ocr',
        '/calidad-descripciones', '/identificacion-imagenes', '/entrenamiento',
        '/equipo', '/valor-agregado', '/servicio-barpe', '/front-back', '/api-node',
        '/aws-ec2', '/amazon-rds', '/cohere', '/pinecone', '/gemini', '/mistral',
        '/knowledge-graph', '/zep-graphiti', '/reportes', '/problemas',
        '/procesamiento', '/rerank-process', '/vector-metadata', '/barpe-ai'
      ];

      routes.forEach(route => {
        try {
          // Intentar obtener el contenido de la página
          const pageElement = document.querySelector(`[data-route="${route}"]`);
          if (pageElement) {
            const title = pageElement.querySelector('h1, h2, h3')?.textContent || route.split('/').pop();
            const content = pageElement.textContent || '';
            
            pages.push({
              path: route,
              title: title,
              content: content.substring(0, 500) // Limitar contenido para búsqueda
            });
          }
        } catch (error) {
          console.log(`No se pudo extraer contenido de ${route}`);
        }
      });

      setSiteContent(pages);
    };

    // Extraer contenido después de que la página se haya cargado
    setTimeout(extractPageContent, 1000);
  }, [location]);

  // Función para buscar en todo el sitio
  const searchInSite = (searchTerm) => {
    if (!searchTerm.trim()) {
      setResults([]);
      setShowResults(false);
      return;
    }
    const term = searchTerm.toLowerCase();
    const results = siteIndex
      .filter(page =>
        page.title.toLowerCase().includes(term) ||
        page.content.toLowerCase().includes(term)
      )
      .map((page, idx) => {
        // Encontrar la posición exacta del término en el contenido
        const contentLower = page.content.toLowerCase();
        const titleLower = page.title.toLowerCase();
        let matchPosition = -1;
        let matchType = '';
        
        if (titleLower.includes(term)) {
          matchPosition = titleLower.indexOf(term);
          matchType = 'title';
        } else if (contentLower.includes(term)) {
          matchPosition = contentLower.indexOf(term);
          matchType = 'content';
        }

        return {
          id: idx,
          title: page.title,
          path: page.path,
          category: "Página del sitio",
          context: page.content,
          searchTerm: term,
          relevance: 10,
          matchPosition: matchPosition,
          matchType: matchType
        };
      })
      .slice(0, 10);

    setResults(results);
    setShowResults(true);
  };

  // Función para buscar en la página actual
  const searchInCurrentPage = (searchTerm) => {
    const results = [];
    const term = searchTerm.toLowerCase();

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function(node) {
          if (node.parentElement.tagName === 'SCRIPT' || 
              node.parentElement.tagName === 'STYLE' ||
              node.parentElement.style.display === 'none' ||
              node.parentElement.style.visibility === 'hidden') {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const textNodes = [];
    let node;
    while (node = walker.nextNode()) {
      if (node.textContent.trim() && node.textContent.toLowerCase().includes(term)) {
        textNodes.push(node);
      }
    }

    textNodes.forEach((textNode, index) => {
      const parentElement = textNode.parentElement;
      const textContent = textNode.textContent.trim();
      const startIndex = textContent.toLowerCase().indexOf(term);
      const endIndex = startIndex + term.length;
      
      const contextStart = Math.max(0, startIndex - 50);
      const contextEnd = Math.min(textContent.length, endIndex + 50);
      const context = textContent.substring(contextStart, contextEnd);
      
      let title = 'Contenido de la página actual';
      let currentElement = parentElement;
      
      while (currentElement && currentElement !== document.body) {
        if (currentElement.tagName === 'H1' || currentElement.tagName === 'H2' || 
            currentElement.tagName === 'H3' || currentElement.tagName === 'H4') {
          title = currentElement.textContent.trim();
          break;
        }
        currentElement = currentElement.parentElement;
      }

      results.push({
        id: `current-${index}`,
        title: title,
        path: location.pathname,
        category: 'Página actual',
        context: context,
        searchTerm: term,
        relevance: 15, // Mayor relevancia para contenido actual
        element: parentElement
      });
    });

    return results;
  };

  // Manejar cambios en la búsqueda con debounce
  const handleSearchChange = (value) => {
    setQuery(value);

    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(() => {
      searchInSite(value);
    }, 300);
  };

  const handleResultClick = (result) => {
    setQuery('');
    setShowResults(false);
    
    if (result.element) {
      // Si es un elemento de la página actual, hacer scroll
      result.element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
      
      result.element.style.backgroundColor = '#ffeb3b';
      setTimeout(() => {
        result.element.style.backgroundColor = '';
      }, 2000);
    } else {
      // Si es otra página, navegar con parámetros de búsqueda
      const searchParams = new URLSearchParams();
      searchParams.set('search', 'true');
      searchParams.set('highlight', result.searchTerm);
      
      navigate(`${result.path}?${searchParams.toString()}`);
    }
  };

  const handleFocus = (e) => {
    setAnchorEl(e.currentTarget);
    if (query.trim() !== '') {
      setShowResults(true);
    }
  };

  const handleClickAway = () => {
    setShowResults(false);
  };

  // Resaltar texto encontrado
  const highlightText = (text, searchTerm) => {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} style={{ 
          backgroundColor: '#ffeb3b', 
          fontWeight: 'bold',
          padding: '1px 2px',
          borderRadius: '2px',
          color: '#000'
        }}>
          {part}
        </span>
      ) : part
    );
  };

  // Función para buscar y resaltar texto en la página actual
  const findAndHighlightText = (searchTerm) => {
    if (!searchTerm) return;
    
    const term = searchTerm.toLowerCase();
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function(node) {
          if (node.parentElement.tagName === 'SCRIPT' || 
              node.parentElement.tagName === 'STYLE' ||
              node.parentElement.style.display === 'none' ||
              node.parentElement.style.visibility === 'hidden') {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    let firstMatch = null;
    let node;
    
    while (node = walker.nextNode()) {
      if (node.textContent.trim() && node.textContent.toLowerCase().includes(term)) {
        firstMatch = node.parentElement;
        break;
      }
    }

    if (firstMatch) {
      // Hacer scroll al elemento
      firstMatch.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
      
      // Resaltar temporalmente
      firstMatch.style.backgroundColor = '#ffeb3b';
      setTimeout(() => {
        firstMatch.style.backgroundColor = '';
      }, 3000);
    }
  };

  // Verificar si hay parámetros de búsqueda en la URL al cargar la página
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchParam = urlParams.get('search');
    const highlightParam = urlParams.get('highlight');
    
    if (searchParam && highlightParam) {
      // Limpiar los parámetros de la URL
      const newUrl = location.pathname;
      navigate(newUrl, { replace: true });
      
      // Buscar y resaltar el texto después de un pequeño delay
      setTimeout(() => {
        findAndHighlightText(highlightParam);
      }, 500);
    }
  }, [location, navigate]);

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <div style={{ position: 'relative', width: '100%' }}>
        <Paper
          component="form"
          sx={{
            display: 'flex', 
            alignItems: 'center', 
            p: '6px 12px', 
            borderRadius: 2,
            background: darkMode === 1 ? 'rgba(40, 40, 40, 0.85)' : 'rgba(255, 255, 255, 0.85)',
            boxShadow: 1,
            backdropFilter: 'blur(10px)',
            border: `1px solid ${darkMode === 1 ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.12)'}`
          }}
          onSubmit={e => e.preventDefault()}
        >
          <SearchIcon sx={{ 
            color: '#4070F4', 
            mr: 1 
          }} />
          <SearchInput
            ref={searchInputRef}
            className="search-input"
            placeholder="Buscar en todo el sitio..."
            value={query}
            onChange={handleSearchChange}
            onFocus={handleFocus}
            style={{
              border: 'none',
              outline: 'none',
              flex: 1,
              fontSize: '0.9rem',
              background: 'transparent',
              color: darkMode === 1 ? '#fff' : '#000'
            }}
          />
        </Paper>
        
        <Popper
          open={showResults}
          anchorEl={anchorEl}
          placement="bottom-start"
          sx={{ 
            width: anchorEl ? anchorEl.offsetWidth : 'auto',
            zIndex: 1300
          }}
        >
          <Paper sx={{
            mt: 1, 
            maxHeight: 400, 
            overflowY: 'auto', 
            borderRadius: 2,
            boxShadow: 3,
            background: darkMode === 1 ? 'rgba(40, 40, 40, 0.9)' : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)'
          }}>
            <List dense>
              {results.length === 0 && query.trim() !== '' ? (
                <ListItem>
                  <ListItemText 
                    primary="No se encontraron coincidencias en el sitio" 
                    sx={{ color: darkMode === 1 ? '#fff' : '#000' }}
                  />
                </ListItem>
              ) : (
                results.map((result) => (
                  <ListItemButton 
                    key={result.id} 
                    onClick={() => handleResultClick(result)}
                    sx={{
                      borderBottom: `1px solid ${darkMode === 1 ? 'rgba(255, 255, 255, 0.12)' : '#e0e0e0'}`,
                      '&:hover': {
                        backgroundColor: 'rgba(64, 112, 244, 0.1)'
                      },
                      '&:last-child': {
                        borderBottom: 'none'
                      },
                      py: 1.5
                    }}
                  >
                    <ListItemText 
                      primary={
                        <div>
                          <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 0.5, color: darkMode === 1 ? '#fff' : 'rgba(0,0,0,0.87)' }}>
                            {result.title}
                          </Typography>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: darkMode === 1 ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)',
                              mb: 1,
                              fontSize: '0.8rem',
                              lineHeight: 1.3
                            }}
                          >
                            ...{highlightText(result.context, result.searchTerm)}...
                          </Typography>
                          <Chip 
                            label={result.category} 
                            size="small" 
                            sx={{ 
                              backgroundColor: '#4070F4',
                              color: '#fff',
                              fontSize: '0.7rem',
                              height: '20px'
                            }} 
                          />
                        </div>
                      }
                    />
                  </ListItemButton>
                ))
              )}
            </List>
          </Paper>
        </Popper>
      </div>
    </ClickAwayListener>
  );
};

export default SearchBarNavbar;