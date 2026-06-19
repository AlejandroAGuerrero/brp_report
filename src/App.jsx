import React, { useState } from 'react';
import { Box } from '@mui/material';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Presentacion from './components/pages/Presentacion';
import Equipo from './components/pages/Equipo';
import Reportes from './components/pages/Reportes';
import Antecedente from './components/pages/Antecedente';
import Procesamiento from './components/pages/Procesamiento';
import Embeddings from './components/pages/Embeddings';
import Cohere from './components/pages/Cohere';
import CohereEjemplo from './components/embeddings/CohereEmbedding';
import Pinecone from './components/pages/Pinecone';
import PineconeFuncionamiento from './components/pages/PineconeFuncionamiento';
import BusquedaSemanticaFuncionamiento from './components/pages/BusquedaSemanticaFuncionamiento';
import BusquedaSemanticaIntegracion from './components/pages/BusquedaSemanticaIntegracion';
import BusquedaSemanticaRerank from './components/pages/BusquedaSemanticaRerank';
import RerankProcess from './components/pages/RerankProcess';
import CoherePinecone from './components/pages/CoherePinecone';
import VectorMetadata from './components/pages/VectorMetadata';
import ApiNode from './components/pages/ApiNode';
import RerankService from './components/pages/RerankService';
import RerankSearchApp from './components/pages/RerankSearchApp';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/Footer';
import ApiRerank from './components/pages/ApiRerank';
import AwsEc2 from './components/pages/AwsEc2';
import FrontBack from './components/pages/FrontBack';
import Problemas from './components/pages/Problemas';
import BusquedaSemanticaObjetivo from './components/pages/BusquedaSemanticaObjetivo';
import Porqueopenai from './components/pages/Porqueopenai';
import Entrenamiento from './components/pages/Entrenamiento';
import Reporte23ENE25 from './components/pages/Reporte23ENE25';
import Report30ENE25 from './components/pages/Report30ENE25';
import Reporte13FEB25 from './components/pages/Reporte13FEB25';
import Reporte27FEB25 from './components/pages/Reporte27FEB25';
import Reporte06MAR25 from './components/pages/Reporte06MAR25';
import Reporte12MAR25 from './components/pages/Reporte12MAR25';
import Reporte20MAR25 from './components/pages/Reporte20MAR25';
import Reporte27MAR25 from './components/pages/Reporte27MAR25';
import Reporte03ABR25 from './components/pages/Reporte03ABR25';
import Reporte10ABR25_Anibal from './components/pages/Reporte10ABR25_Anibal';
import Reporte12MAY25 from './components/pages/Reporte12MAY25';
import Reporte23MAY25 from './components/pages/Reporte23MAY25';
import Reporte30MAY25 from './components/pages/Reporte30MAY25';
import Reporte4JUN25 from './components/pages/Reporte4JUN25';
import Reporte16JUN25 from './components/pages/Reporte16JUN25';
import Reporte1AGO25 from './components/pages/Reporte1AGO25';
import Reporte19AGO25 from './components/pages/Reporte19AGO25';
import MCP_anibal from './components/pages/MCP_anibal';
import EliminacionMarcasAgua from './components/pages/EliminacionMarcasAgua';
import Reporte04SEP25 from './components/pages/Reporte04SEP25';
import Reporte13OCT25 from './components/pages/Reporte13OCT25';
import Reporte27OCT25 from './components/pages/Reporte27OCT25';
import Reporte13NOV25 from './components/pages/Reporte13NOV25';
import Reporte26NOV25 from './components/pages/Reporte26NOV25';
import Reporte16DIC25 from './components/pages/Reporte16DIC25';
import Reporte2ENE26 from './components/pages/Reporte2ENE26';
import Reporte19ENE25 from './components/pages/Reporte19ENE25';
import AmazonRds from './components/pages/AmazonRds';
import ServicioBarpe from './components/pages/ServicioBarpe';
import KnowledgeGraph from './components/pages/KnowledgeGraph';
import BarpeAI from './components/pages/BarpeAI';
import ObjectiveScope from './components/pages/ObjectiveScope';
import Ocr from './components/pages/Ocr';
import DataProcess from './components/pages/DataProcess';
import Gemini from './components/pages/Gemini';
import ScrollToTop from './components/ScrollToTop';
import ZepGraphiti from './components/pages/ZepGraphiti';
import Anthropic from './components/pages/AnthropicEmbedding';
import Mistral from './components/pages/Mistral';
import MistraTuningPrompts from './components/pages/MistraTuningPrompts';
import MistralGemini from './components/pages/MistralGemini';
import KnowledgeGraphIntegracion from './components/pages/KnowledgeGraphIntegracion';
import ReporteEjecutivo from './components/pages/ReporteEjecutivo'; 
import CohereCostos from './components/pages/CohereCostos';
import ValorAgregado from './components/pages/ValorAgregado'; 
import OcrCore from './components/pages/OcrCore';
import IdentificacionImagenesProblema from './components/pages/IdentificacionImagenesProblema';
import IdentificacionImagenesProceso from './components/pages/IdentificacionImagenesProceso';
import DescripcionProblema from './components/pages/DescripcionProblema';
import DescripcionProceso from './components/pages/DescripcionProceso';
import CalidadDescripcionesProblema from './components/pages/CalidadDescripcionesProblema';
import CalidadDescripcionesProceso from './components/pages/CalidadDescripcionesProceso';
import BusquedaSemanticaProblema from './components/pages/BusquedaSemanticaProblema';
import BusquedaSemanticaEmbeddings from './components/pages/BusquedaSemanticaEmbeddings';
import BusquedaSemanticaVectoresAlmacenamiento from './components/pages/BusquedaSemanticaVectoresAlmacenamiento';
import BusquedaSemanticaProceso from './components/pages/BusquedaSemanticaProceso';
import OcrCoreAntecedentes from './components/pages/OcrCoreAntecedentes';
import OcrCoreBusquedaSoluciones from './components/pages/OcrCoreBusquedaSoluciones';
import OcrCoreModelosIA from './components/pages/OcrCoreModelosIA';
import OcrCoreEntrenamiento from './components/pages/OcrCoreEntrenamiento'; 
import IdentificacionImagenesProblemaDesafios from './components/pages/IdentificacionImagenesProblemaDesafios';
import IdentificacionImagenesProblemaDescripcion from './components/pages/IdentificacionImagenesProblemaDescripcion';
import IdentificacionImagenesProblemaMetodos from './components/pages/IdentificacionImagenesProblemaMetodos';
import IdentificacionImagenesProcesoInvestigacion from './components/pages/IdentificacionImagenesProcesoInvestigacion';
import IdentificacionImagenesProcesoResultados from './components/pages/IdentificacionImagenesProcesoResultados';
import IdentificacionImagenesProcesoTecnicas from './components/pages/IdentificacionImagenesProcesoTecnicas';
import DescripcionProblemaComplicaciones from './components/pages/DescripcionProblemaComplicaciones';
import DescripcionProblemaProcesosAnteriores from './components/pages/DescripcionProblemaProcesosAnteriores';
import DescripcionProblemaLimitaciones from './components/pages/DescripcionProblemaLimitaciones';
import DescripcionProcesoFlujo from './components/pages/DescripcionProcesoFlujo';
import DescripcionProcesoMetodos from './components/pages/DescripcionProcesoMetodos';
import DescripcionProcesoOptimizacion from './components/pages/DescripcionProcesoOptimizacion';
import CalidadDescripcionesProblemaDesafios from './components/pages/CalidadDescripcionesProblemaDesafios';
import CalidadDescripcionesProblemaEvaluacion from './components/pages/CalidadDescripcionesProblemaEvaluacion';
import CalidadDescripcionesProblemaMetricas from './components/pages/CalidadDescripcionesProblemaMetricas';
import CalidadDescripcionesProcesoIteraciones from './components/pages/CalidadDescripcionesProcesoIteraciones';
import CalidadDescripcionesProcesoMetodologia from './components/pages/CalidadDescripcionesProcesoMetodologia';
import CalidadDescripcionesProcesoValidacion from './components/pages/CalidadDescripcionesProcesoValidacion';
import Busqueda from './components/pages/Busqueda';
import ProblemasCoherePinecone from './components/pages/ProblemasCoherePinecone';

// Componente wrapper que fuerza la recarga
function RouteWrapper({ Component }) {
  const location = useLocation();
  
  return (
    <Box 
      key={location.pathname} // Esto fuerza una recarga completa del componente
      sx={{ 
        width: '100%',
        minHeight: '100%'
      }}
    >
      <Layout>
        <Component />
      </Layout>
    </Box>
  );
}

function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Router>
      <ScrollToTop />
      <Box sx={{ 
        display: 'flex',
        height: '100vh',
        overflow: 'hidden' // Previene scroll en el contenedor principal
      }}>
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
        
        {/* Contenedor principal con scroll */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            marginLeft: isOpen ? '250px' : '70px',
            transition: 'margin-left 0.3s ease',
            overflowY: 'scroll', // Cambio importante aquí
            height: '100vh',
            position: 'relative',
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: '#f1f1f1',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#888',
              borderRadius: '4px',
            },
            scrollBehavior: 'instant' // Forzar scroll instantáneo
          }}
        >
          {/* Contenedor del contenido */}
          <Box sx={{ 
            padding: '20px',
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <Box sx={{ flexGrow: 1 }}>
              <Routes>
                <Route path="/" element={<RouteWrapper Component={Presentacion} />} />
                <Route path="equipo" element={<RouteWrapper Component={Equipo} />} />
                <Route path="reportes" element={<RouteWrapper Component={Reportes} />} />
                <Route path="antecedente" element={<RouteWrapper Component={Antecedente} />} />
                <Route path="procesamiento" element={<RouteWrapper Component={Procesamiento} />} />
                <Route path="embeddings" element={<RouteWrapper Component={Embeddings} />} />
                <Route path="embeddings/cohere" element={<RouteWrapper Component={Cohere} />} />
                <Route path="embeddings/cohere/ejemplo" element={<RouteWrapper Component={CohereEjemplo} />} />
                <Route path="embeddings/pinecone" element={<RouteWrapper Component={Pinecone} />} />
                <Route path="embeddings/pinecone/funcionamiento" element={<RouteWrapper Component={PineconeFuncionamiento} />} />
                <Route path="busqueda" element={<RouteWrapper Component={Busqueda} />} />
                <Route path="busqueda/funcionamiento" element={<RouteWrapper Component={BusquedaSemanticaFuncionamiento} />} />
                <Route path="busqueda/integracion" element={<RouteWrapper Component={BusquedaSemanticaIntegracion} />} />
                <Route path="busqueda/rerank" element={<RouteWrapper Component={BusquedaSemanticaRerank} />} />
                <Route path="busqueda/rerank-process" element={<RouteWrapper Component={RerankProcess} />} />
                <Route path="desarrollo/cohere-pinecone" element={<RouteWrapper Component={CoherePinecone} />} />
                <Route path="busqueda-semantica/vector-metadata" element={<RouteWrapper Component={VectorMetadata} />} />
                <Route path="desarrollo/api" element={<RouteWrapper Component={ApiNode} />} />
                <Route path="busqueda-semantica/rerank-service" element={<RouteWrapper Component={RerankService} />} />
                <Route path="busqueda-semantica/rerank-search-app" element={<RouteWrapper Component={RerankSearchApp} />} />
                <Route path="busqueda-semantica/api-rerank" element={<RouteWrapper Component={ApiRerank} />} />
                <Route path="busqueda-semantica/aws-ec2" element={<RouteWrapper Component={AwsEc2} />} />
                <Route path="desarrollo/front-back" element={<RouteWrapper Component={FrontBack} />} />
                <Route path="busqueda-semantica/problemas" element={<RouteWrapper Component={Problemas} />} />
                <Route path="busqueda/objetivo" element={<RouteWrapper Component={BusquedaSemanticaObjetivo} />} />
                <Route path="implementacion/porqueopenai" element={<RouteWrapper Component={Porqueopenai} />} />
                <Route path="implementacion/entrenamiento" element={<RouteWrapper Component={Entrenamiento} />} />
                <Route path="reportes/reporte23ene25" element={<RouteWrapper Component={Reporte23ENE25} />} />
                <Route path="reportes/reporte30ene25" element={<RouteWrapper Component={Report30ENE25} />} />
                <Route path="reportes/reporte13feb25" element={<RouteWrapper Component={Reporte13FEB25} />} />
                <Route path="reportes/reporte06mar25" element={<RouteWrapper Component={Reporte06MAR25} />} />
                <Route path="reportes/reporte12mar25" element={<RouteWrapper Component={Reporte12MAR25} />} />
                <Route path="reportes/reporte20mar25" element={<RouteWrapper Component={Reporte20MAR25} />} />
                <Route path="reportes/reporte27mar25" element={<RouteWrapper Component={Reporte27MAR25} />} />
                <Route path="reportes/reporte03abr25" element={<RouteWrapper Component={Reporte03ABR25} />} />
                <Route path="reportes/reporte10abr25_anibal" element={<RouteWrapper Component={Reporte10ABR25_Anibal} />} />
                <Route path="reportes/reporte12may25" element={<RouteWrapper Component={Reporte12MAY25} />} />
                <Route path="reporte/reporte23may25" element={<RouteWrapper Component={Reporte23MAY25} />} />
                <Route path="reporte/reporte30may25" element={<RouteWrapper Component={Reporte30MAY25} />} />
                <Route path="reportes/reporte04jun25" element={<RouteWrapper Component={Reporte4JUN25} />} />
                <Route path="reportes/reporte16jun25" element={<RouteWrapper Component={Reporte16JUN25} />} />
                <Route path="reportes/reporte1ago25" element={<RouteWrapper Component={Reporte1AGO25} />} />
                <Route path="reportes/reporte19ago25" element={<RouteWrapper Component={Reporte19AGO25} />} />
                <Route path="reportes/reporte04sep25" element={<RouteWrapper Component={Reporte04SEP25} />} />
                <Route path="reportes/reporte13oct25" element={<RouteWrapper Component={Reporte13OCT25} />} />
                <Route path="reportes/reporte27oct25" element={<RouteWrapper Component={Reporte27OCT25} />} />
                <Route path="reportes/reporte13nov25" element={<RouteWrapper Component={Reporte13NOV25} />} />
                <Route path="reportes/reporte26nov25" element={<RouteWrapper Component={Reporte26NOV25} />} />
                <Route path="reportes/reporte16dic25" element={<RouteWrapper Component={Reporte16DIC25}/>} />
                <Route path="reportes/reporte2ene26" element={<RouteWrapper Component={Reporte2ENE26} />} />
                <Route path="reportes/reporte19ene25" element={<RouteWrapper Component={Reporte19ENE25} />} />
                <Route path="mcp-anibal" element={<RouteWrapper Component={MCP_anibal} />} />
                <Route path="eliminacion-marcas-agua" element={<RouteWrapper Component={EliminacionMarcasAgua} />} />
                <Route path="busqueda-semantica/amazon-rds" element={<RouteWrapper Component={AmazonRds} />} />
                <Route path="busqueda-semantica/servicio-barpe" element={<RouteWrapper Component={ServicioBarpe} />} />
                <Route path="knowledge-graphs" element={<RouteWrapper Component={KnowledgeGraph} />} />
                <Route path="barpeAI" element={<RouteWrapper Component={BarpeAI} />} />
                <Route path="objectives" element={<RouteWrapper Component={ObjectiveScope} />} />
                <Route path="ocr" element={<RouteWrapper Component={Ocr} />} />
                <Route path="data-process" element={<RouteWrapper Component={DataProcess} />} />
                <Route path="implementacion/gemini" element={<RouteWrapper Component={Gemini} />} />
                <Route path="implementacion/mistral" element={<RouteWrapper Component={Mistral} />} />
                <Route path="knowledge-graphs/zepgraphiti" element={<RouteWrapper Component={ZepGraphiti} />} />
                <Route path="embeddings/anthropic" element={<RouteWrapper Component={Anthropic} />} />
                <Route path="reportes/reporte27feb25" element={<RouteWrapper Component={Reporte27FEB25} />} />
                <Route path="implementacion/mistral-tuning-prompts" element={<RouteWrapper Component={MistraTuningPrompts} />} />
                <Route path="implementacion/mistral-gemini" element={<RouteWrapper Component={MistralGemini} />} />
                <Route path="reporte-ejecutivo" element={<RouteWrapper Component={ReporteEjecutivo} />} />
                <Route path="cohere-costos" element={<RouteWrapper Component={CohereCostos} />} />
                <Route path="valor-agregado" element={<RouteWrapper Component={ValorAgregado} />} />
                <Route path="ocr-core" element={<RouteWrapper Component={OcrCore} />} />
                <Route path="/identificacion-imagenes/problema" element={<RouteWrapper Component={IdentificacionImagenesProblema} />} />
                <Route path="/identificacion-imagenes/proceso" element={<RouteWrapper Component={IdentificacionImagenesProceso} />} />
                <Route path="/descripcion/problema" element={<RouteWrapper Component={DescripcionProblema} />} />
                <Route path="/descripcion/proceso" element={<RouteWrapper Component={DescripcionProceso} />} />
                <Route path="/calidad-descripciones/problema" element={<RouteWrapper Component={CalidadDescripcionesProblema} />} />
                <Route path="/calidad-descripciones/proceso" element={<RouteWrapper Component={CalidadDescripcionesProceso} />} />
                <Route path="/busqueda-semantica/problema" element={<RouteWrapper Component={BusquedaSemanticaProblema} />} />
                <Route path="/busqueda-semantica/embeddings" element={<RouteWrapper Component={BusquedaSemanticaEmbeddings} />} />
                <Route path="/busqueda-semantica/vectores-almacenamiento" element={<RouteWrapper Component={BusquedaSemanticaVectoresAlmacenamiento} />} />
                <Route path="/busqueda-semantica/proceso" element={<RouteWrapper Component={BusquedaSemanticaProceso} />} />
                <Route path="/ocr-core/antecedentes" element={<RouteWrapper Component={OcrCoreAntecedentes} />} />
                <Route path="/ocr-core/busqueda-soluciones" element={<RouteWrapper Component={OcrCoreBusquedaSoluciones} />} />
                <Route path="/ocr-core/modelos-ia" element={<RouteWrapper Component={OcrCoreModelosIA} />} />
                <Route path="/ocr-core/entrenamiento" element={<RouteWrapper Component={OcrCoreEntrenamiento} />} />  
                <Route path="/identificacion-imagenes/problema/desafios" element={<RouteWrapper Component={IdentificacionImagenesProblemaDesafios} />} />
                <Route path="/identificacion-imagenes/problema/descripcion" element={<RouteWrapper Component={IdentificacionImagenesProblemaDescripcion} />} />
                <Route path="/identificacion-imagenes/problema/metodos" element={<RouteWrapper Component={IdentificacionImagenesProblemaMetodos} />} />
                <Route path="/identificacion-imagenes/proceso/investigacion" element={<RouteWrapper Component={IdentificacionImagenesProcesoInvestigacion} />} />
                <Route path="/identificacion-imagenes/proceso/resultados" element={<RouteWrapper Component={IdentificacionImagenesProcesoResultados} />} />
                <Route path="/identificacion-imagenes/proceso/tecnicas" element={<RouteWrapper Component={IdentificacionImagenesProcesoTecnicas} />} />
                <Route path="/descripcion-problema/complicaciones" element={<RouteWrapper Component={DescripcionProblemaComplicaciones} />} />
                <Route path="/descripcion-problema/procesos-anteriores" element={<RouteWrapper Component={DescripcionProblemaProcesosAnteriores} />} />
                <Route path="/descripcion-proceso/flujo" element={<RouteWrapper Component={DescripcionProcesoFlujo} />} />
                <Route path="/descripcion-proceso/metodos" element={<RouteWrapper Component={DescripcionProcesoMetodos} />} />
                <Route path="/descripcion-proceso/optimizacion" element={<RouteWrapper Component={DescripcionProcesoOptimizacion} />} />
                <Route path="/descripcion-problema/limitaciones" element={<RouteWrapper Component={DescripcionProblemaLimitaciones} />} />
                <Route path="/calidad-descripciones/problema/desafios" element={<RouteWrapper Component={CalidadDescripcionesProblemaDesafios} />} />
                <Route path="/calidad-descripciones/problema/evaluacion" element={<RouteWrapper Component={CalidadDescripcionesProblemaEvaluacion} />} />
                <Route path="/calidad-descripciones/problema/metricas" element={<RouteWrapper Component={CalidadDescripcionesProblemaMetricas} />} />
                <Route path="/calidad-descripciones/proceso/iteraciones" element={<RouteWrapper Component={CalidadDescripcionesProcesoIteraciones} />} />
                <Route path="/calidad-descripciones/proceso/metodologia" element={<RouteWrapper Component={CalidadDescripcionesProcesoMetodologia} />} />
                <Route path="/calidad-descripciones/proceso/validacion" element={<RouteWrapper Component={CalidadDescripcionesProcesoValidacion} />} />  
                <Route path="/busqueda-semantica/issues-soluciones" element={<RouteWrapper Component={ProblemasCoherePinecone} />} />
              </Routes>
            </Box>
            <Footer />
          </Box>
        </Box>
      </Box>
    </Router>
  );
}

export default App; 