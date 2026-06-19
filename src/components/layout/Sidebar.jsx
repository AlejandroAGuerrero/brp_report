import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText,
  Box,
  Typography,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  Home, 
  Group, 
  Assessment, 
  Search,
  MenuOpen,
  ChevronLeft,
  QuestionMark,
  History,
  DataObject,
  DataArray,
  Storage,
  Settings,
  CompareArrows,
  Cloud,
  Web,
  WarningAmber,
  AutoStories,
  CloudQueue,
  AccountTree,
  SmartToy,
  TrackChanges,
  DocumentScanner,
  AutoAwesome,
  Analytics,
  BubbleChart,
  AssessmentOutlined as AssessmentIcon,
  Api,
  IntegrationInstructions,
  DatasetLinked,
  ManageSearch,
  Code,
  AddCircle,
  TextFields,
  Image,
  Description,
  Psychology,
  Build,
  CheckCircle,
  Cached,
  MonetizationOn,
  HistoryEdu,
  Equalizer,
  FilterList,
  HelpOutline,
  Sync
} from '@mui/icons-material';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ExpandLess from '@mui/icons-material/ExpandLess';
import Collapse from '@mui/material/Collapse';
import SearchIcon from '@mui/icons-material/Search';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import SyncIcon from '@mui/icons-material/Sync';
import FilterListIcon from '@mui/icons-material/FilterList';
import CodeIcon from '@mui/icons-material/Code';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import DatasetLinkedIcon from '@mui/icons-material/DatasetLinked';
import ApiIcon from '@mui/icons-material/Api';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import EqualizerIcon from '@mui/icons-material/Equalizer';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import BuildIcon from '@mui/icons-material/Build';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CachedIcon from '@mui/icons-material/Cached';
import { ThemeContext } from '../../context/ThemeContext';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [embeddingsOpen, setEmbeddingsOpen] = useState(true);
  const [pineconeOpen, setPineconeOpen] = useState(false);
  const [busquedaSemanticaOpen, setBusquedaSemanticaOpen] = useState(false);
  const [desarrolloOpen, setDesarrolloOpen] = useState(false);
  const [openAIOpen, setOpenAIOpen] = useState(false);
  const [geminiOpen, setGeminiOpen] = useState(false);
  const [mistralOpen, setMistralOpen] = useState(false);
  const [knowledgeGraphsOpen, setKnowledgeGraphsOpen] = useState(false);
  const [herramientasOpen, setHerramientasOpen] = useState(false);
  const [ocrOpen, setOcrOpen] = useState(false);
  const [identificacionImagenesProblemaOpen, setIdentificacionImagenesProblemaOpen] = useState(false);
  const [identificacionImagenesProcesoOpen, setIdentificacionImagenesProcesoOpen] = useState(false);
  const [descripcionImagenesProblemaOpen, setDescripcionImagenesProblemaOpen] = useState(false);
  const [descripcionImagenesProcesoOpen, setDescripcionImagenesProcesoOpen] = useState(false);
  const [calidadDescripcionesProblemaOpen, setCalidadDescripcionesProblemaOpen] = useState(false);
  const [calidadDescripcionesProcesoOpen, setCalidadDescripcionesProcesoOpen] = useState(false);
  const [reportesOpen, setReportesOpen] = useState(false);
  const location = useLocation();
  const { darkMode } = useContext(ThemeContext);

  const menuItems = [
    { text: 'Presentación', icon: <Home />, path: '/' },
    { text: 'Equipo', icon: <Group />, path: '/equipo' },
  ];

  /*
  // core del proyecto
  const proyectCore = [
    { text: 'BARPE AI', icon: <SmartToy />, path: '/barpeAI', component: 'ProyectCore' },
    { text: 'Objetivos y Alcances', icon: <TrackChanges />, path: '/objectives', component: 'ObjectiveScope' }
  ];

  // Ocr and processing datas
  const OcrData = [
    { text: 'OCR', icon: <DocumentScanner />, path: '/ocr', component: 'Ocr' },
    { text: 'Procesamiento de datos', icon: <DataObject />, path: '/data-process', component: 'DataProcess' }
  ];

  //IA models
  const IAmodels = [
    { 
      text: 'OpenAI', 
      icon: <SmartToy />, 
      path: '/implementacion/openai',
      isOpenAI: true,
      subItems: [
        { text: 'Entrenamiento', icon: <Settings />, path: '/implementacion/entrenamiento', component: 'Entrenamiento' }
      ]
    },
    {
      text: 'GeminiAI',
      icon: <AutoAwesome />,
      path: '/implementacion/gemini',
      isGemini: true,
      subItems: [
        { text: 'Análisis', icon: <Analytics />, path: '/implementacion/gemini', component: 'Gemini' }
      ]
    },
    {
      text: 'MistralAI',
      icon: <DocumentScanner />,
      path: '/implementacion/mistral',
      isMistral: true,
      subItems: [
        { text: 'Análisis', icon: <Analytics />, path: '/implementacion/mistral', component: 'Mistral' },
        { text: 'Tuning and Prompts', icon: <Settings />, path: '/implementacion/mistral-tuning-prompts', component: 'MistraTuningPrompts' },
        { text: 'Gemini', icon: <AutoAwesome />, path: '/implementacion/mistral-gemini', component: 'MistralGemini' }
      ]
    }
  ];
  */
  // valor agregado
  const valorAgregado = [
    { 
      text: 'Nuevas funciones', 
      icon: <AddCircle />, 
      path: '/valor-agregado', 
      isValorAgregado: true,
      subItems: [
        { text: '¿Qué es BARPE IA?', },
        { text: '¿Qué puede hacer BARPE IA?', },
        { text: 'Objetivos y Alcances'}
      ]
     },
  ];

  const limpiezaTranscripciondeTexto = [
    { 
      text: 'OCR', 
      icon: <TextFields />, 
      path: '/ocr-core', 
      isOCR: true,
      subItems: [
        { text: 'Antecedentes', icon: <HistoryEduIcon />, path: '/ocr-core/antecedentes', component: 'OcrCoreAntecedentes' },
        { text: 'Busqueda de soluciones', icon: <SearchIcon />, path: '/ocr-core/busqueda-soluciones', component: 'OcrCoreBusquedaSoluciones' },
        { text: 'Modelos de IA', icon: <SmartToy />, path: '/ocr-core/modelos-ia', component: 'OcrCoreModelosIA' },
        { text: 'Entrenamiento', icon: <Settings />, path: '/ocr-core/entrenamiento', component: 'OcrCoreEntrenamiento' }
      ]
    }
  ];

  const identificaciondeImagenes = [
    { 
      text: 'Problema', 
      icon: <WarningAmber />, 
      path: '/identificacion-imagenes/problema', 
      isIdentificacionImagenesProblema: true,
      subItems: [
        { text: 'Descripción del Problema Principal', icon: <Description />, path: '/identificacion-imagenes/problema/descripcion', component: 'IdentificacionImagenesProblemaDescripcion' },
        { text: 'Métodos de Identificación', icon: <BuildIcon />, path: '/identificacion-imagenes/problema/metodos', component: 'IdentificacionImagenesProblemaMetodos' },
        { text: 'Desafíos Encontrados', icon: <PsychologyIcon />, path: '/identificacion-imagenes/problema/desafios', component: 'IdentificacionImagenesProblemaDesafios' }
      ]
    },
    { 
      text: 'Proceso', 
      icon: <TrackChanges />, 
      path: '/identificacion-imagenes/proceso', 
      isIdentificacionImagenesProceso: true,
      subItems: [
        { text: 'Investigación y Análisis de Pruebas', icon: <SearchIcon />, path: '/identificacion-imagenes/proceso/investigacion', component: 'IdentificacionImagenesProcesoInvestigacion' },
        { text: 'Técnicas de Entrenamiento de Modelos', icon: <Settings />, path: '/identificacion-imagenes/proceso/tecnicas', component: 'IdentificacionImagenesProcesoTecnicas' },
        { text: 'Resultados Obtenidos', icon: <AssessmentIcon />, path: '/identificacion-imagenes/proceso/resultados', component: 'IdentificacionImagenesProcesoResultados' }
      ]
    }
  ];

  const descripciondeImagenes = [
    { 
      text: 'Problema', 
      icon: <Image />, 
      path: '/descripcion/problema', 
      isDescripcionImagenesProblema: true,
      subItems: [
        { text: 'Utilización de Procesos Anteriores', icon: <HistoryEduIcon />, path: '/descripcion-problema/procesos-anteriores', component: 'DescripcionProblemaProcesosAnteriores' },
        { text: 'Complicaciones Encontradas', icon: <WarningAmber />, path: '/descripcion-problema/complicaciones', component: 'DescripcionProblemaComplicaciones' },
        { text: 'Limitaciones Técnicas', icon: <BuildIcon />, path: '/descripcion-problema/limitaciones', component: 'DescripcionProblemaLimitaciones' }
      ]
    },
    { 
      text: 'Proceso', 
      icon: <AutoAwesome />, 
      path: '/descripcion/proceso', 
      isDescripcionImagenesProceso: true,
      subItems: [
        { text: 'Flujo de Trabajo Desarrollado', icon: <AccountTree />, path: '/descripcion-proceso/flujo', component: 'DescripcionProcesoFlujo' },
        { text: 'Métodos de Extracción de Características', icon: <DataObject />, path: '/descripcion-proceso/metodos', component: 'DescripcionProcesoMetodos' },
        { text: 'Optimización de Descripciones', icon: <Settings />, path: '/descripcion-proceso/optimizacion', component: 'DescripcionProcesoOptimizacion' }
      ]
    }
  ];

  const calidaddeDescripciones = [
    { 
      text: 'Problema', 
      icon: <Analytics />, 
      path: '/calidad-descripciones/problema', 
      isCalidadDescripcionesProblema: true,
      subItems: [
        { text: 'Criterios de Evaluación', icon: <AssessmentIcon />, path: '/calidad-descripciones/problema/evaluacion', component: 'CalidadDescripcionesProblemaEvaluacion' },
        { text: 'Desafíos de Precisión', icon: <PsychologyIcon />, path: '/calidad-descripciones/problema/desafios', component: 'CalidadDescripcionesProblemaDesafios' },
        { text: 'Métricas Utilizadas', icon: <EqualizerIcon />, path: '/calidad-descripciones/problema/metricas', component: 'CalidadDescripcionesProblemaMetricas' }
      ]
    },
    { 
      text: 'Proceso', 
      icon: <BubbleChart />, 
      path: '/calidad-descripciones/proceso', 
      isCalidadDescripcionesProceso: true,
      subItems: [
        { text: 'Metodología de Mejora', icon: <BuildIcon />, path: '/calidad-descripciones/proceso/metodologia', component: 'CalidadDescripcionesProcesoMetodologia' },
        { text: 'Validación de Resultados', icon: <CheckCircleIcon />, path: '/calidad-descripciones/proceso/validacion', component: 'CalidadDescripcionesProcesoValidacion' },
        { text: 'Iteraciones Realizadas', icon: <CachedIcon />, path: '/calidad-descripciones/proceso/iteraciones', component: 'CalidadDescripcionesProcesoIteraciones' }
      ]
    }
  ];

  const busquedasemantica = [
    {
      text: 'Busqueda Semantica',
      icon: <SearchIcon />,
      path: '/busqueda-semantica',
      isBusquedaSemantica: true,
      subItems: [
        { text: 'Problema', icon: <WarningAmber />, path: '/busqueda-semantica/problema', component: 'BusquedaSemanticaProblema' },
        { text: 'Tecnologías de Embeddings', icon: <DataArray />, path: '/busqueda-semantica/embeddings', component: 'BusquedaSemanticaEmbeddings' },
        { text: 'Vectores y Almacenamiento', icon: <Storage />, path: '/busqueda-semantica/vectores-almacenamiento', component: 'BusquedaSemanticaVectoresAlmacenamiento' },
        { text: 'Proceso', icon: <TrackChanges />, path: '/busqueda-semantica/proceso', component: 'BusquedaSemanticaProceso' },
        { text: 'Cohere | Pinecone', icon: <IntegrationInstructions />, path: '/busqueda-semantica/cohere-pinecone', component: 'CoherePinecone' },
        { text: 'Vectores | Metadata', icon: <DatasetLinked />, path: '/busqueda-semantica/vector-metadata', component: 'VectorMetadata' },
        { text: 'Servicio Búsqueda Semántica', icon: <ManageSearch />, path: '/busqueda-semantica/rerank-service', component: 'RerankService' },
        { text: 'App de Búsqueda', icon: <Search />, path: '/busqueda-semantica/rerank-search-app', component: 'RerankSearchApp' },
        { text: 'API Rerank', icon: <Api />, path: '/busqueda-semantica/api-rerank', component: 'ApiRerank' },
        { text: 'AWS EC2', icon: <Cloud />, path: '/busqueda-semantica/aws-ec2', component: 'AwsEc2' },
        { text: 'Problemas Comunes', icon: <WarningAmber />, path: '/busqueda-semantica/problemas', component: 'Problemas' },
        { text: 'Amazon RDS', icon: <CloudQueue />, path: '/busqueda-semantica/amazon-rds', component: 'AmazonRds' },
        { text: 'Servicio BARPE', icon: <Code />, path: '/busqueda-semantica/servicio-barpe', component: 'ServicioBarpe' },
        { text: 'Issues y soluciones', icon: <WarningAmber />, path: '/busqueda-semantica/issues-soluciones', component: 'ProblemasCoherePinecone' }
      ]
    }
  ];

  // Comentando la sección de reportes
  const reportes = [
    {
      text: 'Reportes',
      icon: <AssessmentIcon />,
      path: '/reportes',
      isReportes: true,
      subItems: [ 
        { text: 'Reporte 19/ENE/25', path: '/reportes/reporte19ene25', component: 'Reporte19ENE25' },
        { text: 'Reporte 02/ENE/26', path: '/reportes/reporte2ene26', component: 'Reporte2ENE26' },
        { text: 'Reporte 16/DIC/25', path: '/reportes/reporte16dic25', component: 'Reporte16DIC25' },
        { text: 'Reporte 26/NOV/25', path: '/reportes/reporte26nov25', component: 'Reporte26NOV25' },
        { text: 'Reporte 13/NOV/25', path: '/reportes/reporte13nov25', component: 'Reporte13NOV25' },
        { text: 'Reporte 27/OCT/25', path: '/reportes/reporte27oct25', component: 'Reporte27OCT25' },
        { text: 'Reporte 13/OCT/25', path: '/reportes/reporte13oct25', component: 'Reporte13OCT25' },
        { text: 'Reporte 04/SEP/25', path: '/reportes/reporte04sep25', component: 'Reporte04SEP25' },
        { text: 'Reporte 19/AGO/25', path: '/reportes/reporte19ago25', component: 'Reporte19AGO25' },
        { text: 'MCP Anibal', path: '/mcp-anibal', component: 'MCP_anibal' },
        { text: 'Reporte 10/AGO/25', path: '/reportes/reporte1ago25', component: 'Reporte1AGO25' },
        { text: 'Reporte 16/JUN/25', path: '/reportes/reporte16jun25', component: 'Reporte16JUN25' },
        { text: 'Reporte 04/JUN/25', path: '/reportes/reporte04jun25', component: 'Reporte4JUN25' },
        { text: 'Reporte 30/MAY/25', path: '/reportes/reporte30may25', component: 'Reporte30MAY25' },
        { text: 'Reporte 23/MAY/25', path: '/reportes/reporte23may25', component: 'Reporte23/MAY/25'},
        { text: 'Reporte 12/MAY/25', path: '/reportes/reporte12may25', component: 'Reporte12MAY25' },
        { text: 'Reporte 10/ABR/25 - Anibal', path: '/reportes/reporte10abr25_anibal', component: 'Reporte10ABR25_Anibal' },
        { text: 'Reporte 03/ABR/25', path: '/reportes/reporte03abr25', component: 'Reporte03ABR25' },
        { text: 'Reporte 10/ABR/25', path: '/reportes/reporte10abr25', component: 'Reporte10ABR25' },
        { text: 'Reporte 27/MAR/25', path: '/reportes/Reporte27MAR25', component: 'Reporte27MAR25' },
        { text: 'Reporte 20/MAR/25', path: '/reportes/Reporte20MAR25', component: 'Reporte20MAR25' },
        { text: 'Reporte 12/MAR/25', path: '/reportes/reporte12mar25', component: 'Reporte12MAR25' },
        { text: 'Reporte 06/MAR/25', path: '/reportes/reporte06mar25', component: 'Reporte06MAR25' },
        { text: 'Eliminación Marcas de Agua', path: '/eliminacion-marcas-agua', component: 'EliminacionMarcasAgua' },
        { text: 'Reporte 27/FEB/25', path: '/reportes/reporte27feb25', component: 'Reporte27FEB25' },
        { text: 'Reporte 13/FEB/25', path: '/reportes/Reporte13FEB25', component: 'Reporte13FEB25' },
        { text: 'Reporte 30/ENE/25', path: '/reportes/Report30ENE25', component: 'Report30ENE25' },
        { text: 'Reporte 23/ENE/25', path: '/reportes/Reporte23ENE25', component: 'Reporte23ENE25' },
        { text: 'Cohere Costos', icon: <MonetizationOnIcon />, path: '/cohere-costos', component: 'CohereCostos' }
      ]
    }
  ];

  const reporteEjecutivo = [
    { text: 'Reporte Ejecutivo', icon: <EqualizerIcon />, path: '/reporte-ejecutivo', component: 'ReporteEjecutivo' }
  ];
  
  /*
  const implementacionIA = [
    { text: '¿Por qué OpenAI?', icon: <QuestionMark />, path: '/implementacion/porqueopenai', component: 'Porqueopenai'},
    { text: 'Entrenamiento', icon: <Settings />, path: '/implementacion/entrenamiento', component: 'Entrenamiento'}
  ];
  */
 /*
  // Definir la nueva sección de herramientas
  const herramientas = [
    {
      text: 'Pinecone',
      icon: <Storage />,
      path: '/embeddings/pinecone',
      isPinecone: true,
      subItems: [
        { text: '¿Que es?', icon: <QuestionMark />, path: '/embeddings/pinecone' },
        { text: 'Como funciona', icon: <Settings />, path: '/embeddings/pinecone/funcionamiento' }
      ]
    },
    { text: 'Rerank', icon: <FilterListIcon />, path: '/busqueda/rerank' },
    {
      text: 'Knowledge Graphs',
      icon: <AccountTree />,
      path: '/knowledge-graphs',
      component: 'KnowledgeGraph',
      isKnowledgeGraphs: true,
      subItems: [
        { text: '¿Qué es?', icon: <BubbleChart />, path: 'knowledge-graphs/', component: 'KnowledgeGraph' },
        //{ text: 'Zep Graphiti', icon: <BubbleChart />, path: 'knowledge-graphs/zepgraphiti', component: 'ZepGraphiti' },
        { text: 'Integración', icon: <CompareArrows />, path: 'knowledge-graphs/integracion', component: 'KnowledgeGraphIntegracion' }
      ]
    }
  ];
  */
  /*
  // Modificar busquedaSemantica para remover las herramientas
  const busquedaSemantica = [
    { text: 'Antecedente', icon: <History />, path: '/antecedente' },
    { text: 'Procesamiento de datos', icon: <DataObject />, path: '/procesamiento' },
    { 
      text: 'Embeddings (Representación Vectorial)', 
      icon: <DataArray />, 
      path: '/embeddings',
      isEmbeddings: true,
      subItems: [
        { text: '¿Que son?', icon: <QuestionMark />, path: '/embeddings' },
        { text: 'Cohere', icon: <DataArray />, path: '/embeddings/cohere' },
        { text: 'Anthropic', icon: <SmartToy />, path: '/embeddings/anthropic' }
      ]
    },
    {
      text: 'Búsqueda Semántica (Comparaciones y similitudes de texto)',
      icon: <SearchIcon />,
      path: '/busqueda-semantica',
      isBusquedaSemantica: true,
      subItems: [
        { text: '¿Cómo funciona?', icon: <HelpOutlineIcon />, path: '/busqueda/funcionamiento' },
        { text: 'Búsqueda semántica en la biblioteca digital', icon: <AutoStories />, path: '/busqueda/objetivo' },
        { text: 'Cohere | Pinecone', icon: <SyncIcon />, path: '/busqueda/integracion' },
        { text: 'Cohere | Pinecone | Rerank', icon: <CompareArrows />, path: '/busqueda/rerank-process' }
      ]
    },
    {
      text: 'Desarrollo (Implementación de búsqueda)',
      icon: <CodeIcon />,
      path: '/desarrollo',
      isDesarrollo: true,
      subItems: [
        {
          text: 'API',
          icon: <ApiIcon />,
          path: '/desarrollo/api',
          component: 'ApiNode'
        },
        { 
          text: 'Pinecone', 
          icon: <IntegrationInstructionsIcon />, 
          path: '/desarrollo/cohere-pinecone' 
        },
        {
          text: 'Vectores|Metadata',
          icon: <DatasetLinkedIcon />,
          path: '/desarrollo/vector-metadata',
          component: 'VectorMetadata'
        },
        {
          text: 'Servicio Búsqueda Semántica',
          icon: <ManageSearchIcon />,
          path: '/desarrollo/rerank-service',
          component: 'RerankService'
        },
        {
          text: 'App de Búsqueda',
          icon: <SearchIcon />,
          path: '/desarrollo/rerank-search-app',
          component: 'RerankSearchApp'
        },
        {
          text: 'AWS EC2',
          icon: <Cloud />,
          path: '/desarrollo/aws-ec2',
          component: 'AwsEc2'
        },
        {
          text: 'Instalación api búsqueda',
          icon: <IntegrationInstructionsIcon />,
          path: '/desarrollo/api-rerank',
          component: 'ApiRerank'
        },
        {
          text: 'Instalación back y front app',
          icon: <Web />,
          path: '/desarrollo/front-back',
          component: 'FrontBack'
        },
        {
          text: 'Problemas Comunes',
          icon: <WarningAmber />,
          path: '/desarrollo/problemas',
          component: 'Problemas'
        },
        {
          text: 'Amazon RDS',
          icon: <CloudQueue />,
          path: '/desarrollo/amazon-rds',
          component: 'AmazonRds'
        },
        {
          text: 'Servicio BARPE',
          icon: <DataObject />,
          path: '/desarrollo/servicio-barpe',
          component: 'ServicioBarpe'
        }
        
      ]
    }
  ];
 */
  const isSelected = (path) => {
    if (path === '/') {
      return location.pathname === path;
    }
    if (path.includes('/embeddings')) {
      return location.pathname === path;
    }
    return location.pathname === path || location.pathname === `${path}/`;
  };

  return (
    <Box
      sx={{
        width: isOpen ? 250 : 70,
        transition: 'width 0.3s ease',
        height: '100vh',
        background: 'linear-gradient(90deg, #0d47a1 0%, #2196f3 100%)',
        color: 'white',
        position: 'fixed',
        left: 0,
        top: 0,
        display: 'flex',
        flexDirection: 'column',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
          opacity: 0.1,
          animation: 'moveBackground 20s linear infinite',
        },
        '@keyframes moveBackground': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '100% 100%' }
        },
        '& .MuiListItemText-primary': {
          color: 'white',
          opacity: isOpen ? 1 : 0,
          transition: 'opacity 0.2s'
        },
        '& .MuiTypography-root': {
          color: 'white'
        }
      }}
    >
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '20px',
        position: 'relative',
        flexShrink: 0,
        background: darkMode === 1 
        ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
        : 'linear-gradient(90deg, #0d47a1 0%, #2196f3 100%)'
      }}>
        {isOpen && (
          <Typography
            component={Link}
            to="http://187.237.47.169:3030/login"
            target="_blank"
            variant="h6"
            sx={{
              fontWeight: 'bold',
              textAlign: 'center',
              opacity: isOpen ? 1 : 0,
              transition: 'opacity 0.2s',
              width: '100%',
              textDecoration: 'none',
              color: 'white',
              '&:hover': {
                opacity: 0.8
              },
            }}
          >
            BARPE AI
          </Typography>
        )}
        <IconButton
          onClick={() => setIsOpen(!isOpen)}
          sx={{ 
            color: 'white',
            position: 'absolute',
            right: '10px'
          }}
        >
          {isOpen ? <ChevronLeft /> : <MenuOpen />}
        </IconButton>
      </Box>

      <Box
        sx={{
          flexGrow: 1,
          overflow: 'auto',
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: 'rgba(255, 255, 255, 0.1)',
          },
          '&::-webkit-scrollbar-thumb': {
            background: 'rgba(255, 255, 255, 0.3)',
            borderRadius: '3px',
            '&:hover': {
              background: 'rgba(255, 255, 255, 0.4)',
            },
          },
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #0d47a1 0%, #2196f3 100%)'
        }}
      >
        <List>
          {menuItems.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right"
                arrow
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={Link} 
                  to={item.path}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    {item.icon}
                  </ListItemIcon>
                  {isOpen && <ListItemText primary={item.text} />}
                </ListItem>
              </Tooltip>
            </div>
          ))}
        </List>

        {isOpen && (
          <Typography
            variant="subtitle2"
            sx={{
              padding: '16px 24px',
              fontSize: '0.8rem',
              marginTop: '16px'
            }}
          >
            VALOR AGREGADO
          </Typography>
        )}

        <List>
          {valorAgregado.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right" 
                arrow 
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={Link} 
                  to={item.path} 
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    {item.icon}
                  </ListItemIcon>
                  {isOpen && (
                    <ListItemText 
                      primary={item.text}
                      primaryTypographyProps={{
                        fontSize: '0.9rem',
                      }}
                    />
                  )}
                </ListItem>
              </Tooltip>
            </div>
          ))}
        </List>
        

        {isOpen && (
          <Typography
            variant="subtitle2"
            sx={{
              padding: '16px 24px',
              fontSize: '0.8rem',
              marginTop: '16px'
            }}
          >
            LIMPIEZA Y TRANSCRIPCIÓN DE TEXTO
          </Typography>
        )}

        <List>
          {limpiezaTranscripciondeTexto.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right" 
                arrow 
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={item.subItems ? 'div' : Link}
                  to={!item.subItems ? item.path : undefined}
                  onClick={() => {
                    if (item.isOCR) {
                      setOcrOpen(!ocrOpen);
                    }
                  }}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    {item.icon}
                  </ListItemIcon>
                  {isOpen && (
                    <>
                      <ListItemText 
                        primary={item.text}
                        primaryTypographyProps={{
                          fontSize: '0.9rem',
                        }}
                      />
                      {item.subItems && (
                        item.isOCR ? 
                          (ocrOpen ? <ExpandLess /> : <ExpandMore />) : null
                      )}
                    </>
                  )}
                </ListItem>
              </Tooltip>

              {item.subItems && isOpen && (
                <Collapse 
                  in={item.isOCR ? ocrOpen : false} 
                  timeout="auto" 
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {item.subItems.map((subItem) => (
                      <Tooltip
                        key={subItem.text}
                        title={subItem.text}
                        placement="right"
                        arrow
                        disableHoverListener={isOpen}
                      >
                        <ListItem
                          component={Link}
                          to={subItem.path}
                          sx={{
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            },
                            backgroundColor: isSelected(subItem.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                            padding: '8px 24px',
                            paddingLeft: '50px',
                            justifyContent: isOpen ? 'flex-start' : 'center',
                            color: 'white',
                            textDecoration: 'none',
                          }}
                        >
                          <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                            {subItem.icon}
                          </ListItemIcon>
                          {isOpen && (
                            <ListItemText
                              primary={subItem.text}
                              primaryTypographyProps={{
                                fontSize: '0.9rem',
                              }}
                            />
                          )}
                        </ListItem>
                      </Tooltip>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>

        {isOpen && (
          <Typography
            variant="subtitle2"
            sx={{
              padding: '16px 24px',
              fontSize: '0.8rem',
              marginTop: '16px'
            }}
          >
            IDNETIFICACIÓN DE IMÁGENES EN PÁGINAS
          </Typography>
        )}

        <List>
          {identificaciondeImagenes.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right" 
                arrow 
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={item.subItems ? 'div' : Link}
                  to={!item.subItems ? item.path : undefined}
                  onClick={() => {
                    if (item.isIdentificacionImagenesProblema) {
                      setIdentificacionImagenesProblemaOpen(!identificacionImagenesProblemaOpen);
                    } else if (item.isIdentificacionImagenesProceso) {
                      setIdentificacionImagenesProcesoOpen(!identificacionImagenesProcesoOpen);
                    }
                  }}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    {item.icon}
                  </ListItemIcon>
                  {isOpen && (
                    <>
                      <ListItemText 
                        primary={item.text}
                        primaryTypographyProps={{
                          fontSize: '0.9rem',
                        }}
                      />
                      {item.subItems && (
                        item.isIdentificacionImagenesProblema ? 
                          (identificacionImagenesProblemaOpen ? <ExpandLess /> : <ExpandMore />) :
                        item.isIdentificacionImagenesProceso ?
                          (identificacionImagenesProcesoOpen ? <ExpandLess /> : <ExpandMore />) :
                          null
                      )}
                    </>
                  )}
                </ListItem>
              </Tooltip>

              {item.subItems && isOpen && (
                <Collapse 
                  in={
                    item.isIdentificacionImagenesProblema ? identificacionImagenesProblemaOpen : 
                    item.isIdentificacionImagenesProceso ? identificacionImagenesProcesoOpen :
                    false
                  } 
                  timeout="auto" 
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {item.subItems.map((subItem) => (
                      <Tooltip
                        key={subItem.text}
                        title={subItem.text}
                        placement="right"
                        arrow
                        disableHoverListener={isOpen}
                      >
                        <ListItem
                          component={Link}
                          to={subItem.path}
                          sx={{
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            },
                            backgroundColor: isSelected(subItem.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                            padding: '8px 24px',
                            paddingLeft: '50px',
                            justifyContent: isOpen ? 'flex-start' : 'center',
                            color: 'white',
                            textDecoration: 'none',
                          }}
                        >
                          <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                            {subItem.icon}
                          </ListItemIcon>
                          {isOpen && (
                            <ListItemText
                              primary={subItem.text}
                              primaryTypographyProps={{
                                fontSize: '0.9rem',
                              }}
                            />
                          )}
                        </ListItem>
                      </Tooltip>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>

        {isOpen && (
          <Typography
            variant="subtitle2"
            sx={{
              padding: '16px 24px',
              fontSize: '0.8rem',
              marginTop: '16px'
            }}
          >
            DESCRIPCIÓN DE IMÁGENES
          </Typography>
        )}

        <List>
          {descripciondeImagenes.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right" 
                arrow 
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={item.subItems ? 'div' : Link}
                  to={!item.subItems ? item.path : undefined}
                  onClick={() => {
                    if (item.isDescripcionImagenesProblema) {
                      setDescripcionImagenesProblemaOpen(!descripcionImagenesProblemaOpen);
                    } else if (item.isDescripcionImagenesProceso) {
                      setDescripcionImagenesProcesoOpen(!descripcionImagenesProcesoOpen);
                    }
                  }}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    {item.icon}
                  </ListItemIcon>
                  {isOpen && (
                    <>
                      <ListItemText 
                        primary={item.text}
                        primaryTypographyProps={{
                          fontSize: '0.9rem',
                        }}
                      />
                      {item.subItems && (
                        item.isDescripcionImagenesProblema ? 
                          (descripcionImagenesProblemaOpen ? <ExpandLess /> : <ExpandMore />) :
                        item.isDescripcionImagenesProceso ?
                          (descripcionImagenesProcesoOpen ? <ExpandLess /> : <ExpandMore />) :
                          null
                      )}
                    </>
                  )}
                </ListItem>
              </Tooltip>

              {item.subItems && isOpen && (
                <Collapse 
                  in={
                    item.isDescripcionImagenesProblema ? descripcionImagenesProblemaOpen : 
                    item.isDescripcionImagenesProceso ? descripcionImagenesProcesoOpen :
                    false
                  } 
                  timeout="auto" 
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {item.subItems.map((subItem) => (
                      <Tooltip
                        key={subItem.text}
                        title={subItem.text}
                        placement="right"
                        arrow
                        disableHoverListener={isOpen}
                      >
                        <ListItem
                          component={Link}
                          to={subItem.path}
                          sx={{
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            },
                            backgroundColor: isSelected(subItem.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                            padding: '8px 24px',
                            paddingLeft: '50px',
                            justifyContent: isOpen ? 'flex-start' : 'center',
                            color: 'white',
                            textDecoration: 'none',
                          }}
                        >
                          <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                            {subItem.icon}
                          </ListItemIcon>
                          {isOpen && (
                            <ListItemText
                              primary={subItem.text}
                              primaryTypographyProps={{
                                fontSize: '0.9rem',
                              }}
                            />
                          )}
                        </ListItem>
                      </Tooltip>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>

        {isOpen && (
          <Typography
            variant="subtitle2"
            sx={{
              padding: '16px 24px',
              fontSize: '0.8rem',
              marginTop: '16px'
            }}
          >
            CALIDAD DE DESCRIPCIONES
          </Typography>
        )}

        <List>
          {calidaddeDescripciones.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right" 
                arrow 
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={item.subItems ? 'div' : Link}
                  to={!item.subItems ? item.path : undefined}
                  onClick={() => {
                    if (item.isCalidadDescripcionesProblema) {
                      setCalidadDescripcionesProblemaOpen(!calidadDescripcionesProblemaOpen);
                    } else if (item.isCalidadDescripcionesProceso) {
                      setCalidadDescripcionesProcesoOpen(!calidadDescripcionesProcesoOpen);
                    }
                  }}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    {item.icon}
                  </ListItemIcon>
                  {isOpen && (
                    <>
                      <ListItemText 
                        primary={item.text}
                        primaryTypographyProps={{
                          fontSize: '0.9rem',
                        }}
                      />
                      {item.subItems && (
                        item.isCalidadDescripcionesProblema ? 
                          (calidadDescripcionesProblemaOpen ? <ExpandLess /> : <ExpandMore />) :
                        item.isCalidadDescripcionesProceso ?
                          (calidadDescripcionesProcesoOpen ? <ExpandLess /> : <ExpandMore />) :
                          null
                      )}
                    </>
                  )}
                </ListItem>
              </Tooltip>

              {item.subItems && isOpen && (
                <Collapse 
                  in={
                    item.isCalidadDescripcionesProblema ? calidadDescripcionesProblemaOpen : 
                    item.isCalidadDescripcionesProceso ? calidadDescripcionesProcesoOpen :
                    false
                  } 
                  timeout="auto" 
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {item.subItems.map((subItem) => (
                      <Tooltip
                        key={subItem.text}
                        title={subItem.text}
                        placement="right"
                        arrow
                        disableHoverListener={isOpen}
                      >
                        <ListItem
                          component={Link}
                          to={subItem.path}
                          sx={{
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            },
                            backgroundColor: isSelected(subItem.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                            padding: '8px 24px',
                            paddingLeft: '50px',
                            justifyContent: isOpen ? 'flex-start' : 'center',
                            color: 'white',
                            textDecoration: 'none',
                          }}
                        >
                          <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                            {subItem.icon}
                          </ListItemIcon>
                          {isOpen && (
                            <ListItemText
                              primary={subItem.text}
                              primaryTypographyProps={{
                                fontSize: '0.9rem',
                              }}
                            />
                          )}
                        </ListItem>
                      </Tooltip>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>

        {isOpen && (
          <Typography
            variant="subtitle2"
            sx={{
              padding: '16px 24px',
              fontSize: '0.8rem',
              marginTop: '16px'
            }}
          >
            BUSQUEDA SEMÁNTICA
          </Typography>
        )}

        <List>
          {busquedasemantica.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right" 
                arrow 
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={item.subiItems ? 'div' : Link} 
                  to={!item.subItems ? item.path : undefined} 
                  onClick={() => {
                    if (item.isBusquedaSemantica) {
                      setBusquedaSemanticaOpen(!busquedaSemanticaOpen);
                    }
                  }}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    {item.icon}
                  </ListItemIcon>
                  {isOpen && (
                    <>
                    <ListItemText 
                      primary={item.text}
                      primaryTypographyProps={{
                        fontSize: '0.9rem',
                      }}
                    />
                    {item.subItems && (
                      item.isBusquedaSemantica ? 
                        (busquedaSemanticaOpen ? <ExpandLess /> : <ExpandMore />) : null
                    )}
                    </>
                  )}
                </ListItem>
              </Tooltip>

              {item.subItems && isOpen && (
                <Collapse 
                  in={item.isBusquedaSemantica ? busquedaSemanticaOpen : false}
                  timeout="auto"
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {item.subItems.map((subItem) => (
                      <Tooltip
                        key={subItem.text}
                        title={subItem.text}
                        placement="right"
                        arrow
                        disableHoverListener={isOpen}
                      >
                        <ListItem
                          component={Link}
                          to={subItem.path}
                          sx={{
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            },
                            backgroundColor: isSelected(subItem.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                            padding: '8px 24px',
                            paddingLeft: '50px',
                            justifyContent: isOpen ? 'flex-start' : 'center',
                            color: 'white',
                            textDecoration: 'none',
                          }}
                        >
                          <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                            {subItem.icon}
                          </ListItemIcon>
                          {isOpen && (
                            <ListItemText
                              primary={subItem.text}
                              primaryTypographyProps={{
                                fontSize: '0.9rem',
                              }}
                            />
                          )}
                        </ListItem>
                      </Tooltip>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>

        {isOpen && (
          <Typography
            variant="subtitle2"
            sx={{
              padding: '16px 24px',
              fontSize: '0.8rem',
            }}
          >
            REPORTES
          </Typography>
        )}

        <List>
          {reportes.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right"
                arrow
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={Link} 
                  to={!item.subItems ? item.path : undefined}
                  onClick={() => {
                    if (item.isReportes) {
                      setReportesOpen(!reportesOpen);
                    }
                  }}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    <AssessmentIcon />
                  </ListItemIcon>
                  {isOpen && (
                    <>
                      <ListItemText 
                        primary={item.text}
                        primaryTypographyProps={{
                          fontSize: '0.9rem',
                        }}
                      />
                      {item.subItems && (
                        item.isReportes ?
                          (reportesOpen ? <ExpandLess /> : <ExpandMore />) : null
                      )}
                    </>
                  )}
                </ListItem>
              </Tooltip>

              {item.subItems && isOpen && (
                <Collapse
                  in={item.isReportes ? reportesOpen : false}
                  timeout="auto"
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {item.subItems.map((subItem) => (
                      <Tooltip
                        key={subItem.text}
                        tittle={subItem.text}
                        placement="right"
                        arrow
                        disableHoverListener={isOpen}
                      >
                        <ListItem
                          component={Link}
                          to={subItem.path}
                          sx={{
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            },
                            backgroundColor: isSelected(subItem.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                            padding: '8px 24px',
                            paddingLeft: '50px',
                            justifyContent: isOpen ? 'flex-start' : 'center',
                            color: 'white',
                            textDecoration: 'none',
                          }}
                        >
                          {isOpen && (
                            <ListItemText
                              primary={subItem.text}
                              primaryTypographyProps={{
                                fontSize: '0.9rem',
                              }}
                            />  
                          )}
                        </ListItem>
                      </Tooltip>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>

        {isOpen && (
          <Typography
            variant="subtitle2"
            sx={{
              padding: '16px 24px',
              fontSize: '0.8rem',
              marginTop: '16px'
            }}
          >
            REPORTE EJECUTIVO
          </Typography>
        )}


        <List>
          {reporteEjecutivo.map((item) => (
            <div key={item.text}>
              <Tooltip 
                title={item.text} 
                placement="right"
                arrow
                disableHoverListener={isOpen}
              >
                <ListItem 
                  component={Link} 
                  to={item.path}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    backgroundColor: isSelected(item.path) ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    padding: '8px 24px',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: isOpen ? '40px' : 'auto' }}>
                    <AssessmentIcon />
                  </ListItemIcon>
                  {isOpen && (
                    <ListItemText 
                      primary={item.text}
                      primaryTypographyProps={{
                        fontSize: '0.9rem',
                      }}
                    />
                  )}
                </ListItem>
              </Tooltip>
            </div>
          ))}
        </List>

      </Box>
    </Box>
  );
};

export default Sidebar; 