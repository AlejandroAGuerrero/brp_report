import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Presentacion from './components/pages/Presentacion';
import Equipo from './components/pages/Equipo';
import Reportes from './components/pages/Reportes';
import BusquedaSemantica from './components/pages/Antecedente';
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
import Reporte10ABR25 from './components/pages/Reporte10ABR25';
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
import Reporte10ABR25_Anibal from './components/pages/Reporte10ABR25_Anibal';
import AmazonRds from './components/pages/AmazonRds';
import ServicioBarpe from './components/pages/ServicioBarpe';
import KnowledgeGraph from './components/pages/KnowledgeGraph';
import BarpeAI from './components/pages/BarpeAI';
import ObjectiveScope from './components/pages/ObjectiveScope';
import Ocr from './components/pages/Ocr';
import DataProcess from './components/pages/DataProcess';
import Gemini from './components/pages/Gemini';
import ZepGraphiti from './components/pages/ZepGraphiti';
import AnthropicEmbedding from './components/pages/AnthropicEmbedding';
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
import ProblemasCoherePinecone from './components/pages/ProblemasCoherePinecone';


function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Presentacion />} />
          <Route path="/equipo" element={<Equipo />} />
          <Route path="/reportes" element={<Reportes />} />
          <Route path="/antecedente" element={<BusquedaSemantica />} />
          <Route path="/procesamiento" element={<Procesamiento />} />
          <Route path="/embeddings" element={<Embeddings />} />
          <Route path="/embeddings/cohere" element={<Cohere />} />
          <Route path="/embeddings/cohere/ejemplo" element={<CohereEjemplo />} />
          <Route path="/embeddings/pinecone" element={<Pinecone />} />
          <Route path="/embeddings/pinecone/funcionamiento" element={<PineconeFuncionamiento />} />
          <Route path="/busqueda/funcionamiento" element={<BusquedaSemanticaFuncionamiento />} /> 
          <Route path="/busqueda/integracion" element={<BusquedaSemanticaIntegracion />} />
          <Route path="/busqueda/rerank" element={<BusquedaSemanticaRerank />} />
          <Route path="/busqueda/rerank-process" element={<RerankProcess />} />
          <Route path="/busqueda-semantica/cohere-pinecone" element={<CoherePinecone />} />
          <Route path="/busqueda-semantica/vector-metadata" element={<VectorMetadata />} />
          <Route path="/desarrollo/api" element={<ApiNode />} />
          <Route path="/busqueda-semantica/rerank-service" element={<RerankService />} />
          <Route path="/busqueda-semantica/rerank-search-app" element={<RerankSearchApp />} />
          <Route path="/busqueda-semantica/api-rerank" element={<ApiRerank />} />
          <Route path="/busqueda-semantica/aws-ec2" element={<AwsEc2 />} />
          <Route path="/desarrollo/front-back" element={<FrontBack />} />
          <Route path="/busqueda-semantica/problemas" element={<Problemas />} />
          <Route path="/busqueda/objetivo" element={<BusquedaSemanticaObjetivo />} />
          <Route path="/implementacion/porqueopenai" element={<Porqueopenai />} />
          <Route path="/implementacion/entrenamiento" element={<Entrenamiento />} />
          <Route path="/reportes/reporte23ene25" element={<Reporte23ENE25 />} />
          <Route path="/reportes/report30ene25" element={<Report30ENE25 />} />
          <Route path="/reportes/reporte13feb25" element={<Reporte13FEB25 />} />
          <Route path="/reportes/reporte27feb25" element={<Reporte27FEB25 />} />
          <Route path="/reportes/reporte06mar25" element={<Reporte06MAR25 />} />
          <Route path="/reportes/reporte12mar25" element={<Reporte12MAR25 />} />
          <Route path="/reportes/reporte20mar25" element={<Reporte20MAR25 />} />
          <Route path="/reportes/reporte27mar25" element={<Reporte27MAR25 />} />
          <Route path="/reportes/reporte03abr25" element={<Reporte03ABR25 />} />
          <Route path="/reportes/reporte10abr25" element={<Reporte10ABR25 />} />
          <Route path="/reportes/reporte10abr25_anibal" element={<Reporte10ABR25_Anibal />} />
          <Route path="/reportes/reporte12may25" element={<Reporte12MAY25 />} />
          <Route path='/reportes/reporte23may25' element={<Reporte23MAY25 />} />
          <Route path='/reportes/reporte30may25' element={<Reporte30MAY25 />} />
          <Route path='/reportes/reporte04jun25' element={<Reporte4JUN25 />} />
          <Route path='/reportes/reporte16jun25' element={<Reporte16JUN25 />} />
          <Route path='/reportes/reporte1ago25' element={<Reporte1AGO25 />} />
          <Route path='/eliminacion-marcas-agua' element={<EliminacionMarcasAgua />} />
          <Route path='/reportes/reporte19ago25' element={<Reporte19AGO25 />} />
          <Route path='/mcp-anibal' element={<MCP_anibal />} />
          <Route path='/reportes/reporte04sep25' element={<Reporte04SEP25 />} />
          <Route path='/reportes/reporte13oct25' element={<Reporte13OCT25 />} />
          <Route path='/reportes/reporte27oct25' element={<Reporte27OCT25 />} />
          <Route path='/reportes/reporte13nov25' element={<Reporte13NOV25 />} />
          <Route path='/reportes/reporte26nov25' element={<Reporte26NOV25 />} />
          <Route path='/reportes/reporte16dic25' element={<Reporte16DIC25 />} />
          <Route path='/reportes/reporte2ene26' element={<Reporte2ENE26 />} />
          <Route path='/reportes/reporte19ene25' element={<Reporte19ENE25 />} />
          <Route path="/busqueda-semantica/amazon-rds" element={<AmazonRds />} />
          <Route path="/busqueda-semantica/servicio-barpe" element={<ServicioBarpe />} />
          <Route path="/knowledge-graphs" element={<KnowledgeGraph />} />
          <Route path="/barpeAI" element={<BarpeAI />} />
          <Route path="/objectives" element={<ObjectiveScope />} />
          <Route path="/ocr" element={<Ocr />} />
          <Route path="/data-process" element={<DataProcess />} />
          <Route path="/implementacion/gemini" element={<Gemini />} />
          <Route path="/knowledge-graphs/zepgraphiti" element={<ZepGraphiti />} />
          <Route path="/embeddings/anthropic" element={<AnthropicEmbedding />} />
          <Route path="/implementacion/mistral" element={<Mistral />} />
          <Route path="/implementacion/mistral-tuning-prompts" element={<MistraTuningPrompts />} />
          <Route path="/implementacion/mistral-gemini" element={<MistralGemini />} />
          <Route path="/knowledge-graphs/integracion" element={<KnowledgeGraphIntegracion />} />
          <Route path="/reporte-ejecutivo" element={<ReporteEjecutivo />} />
          <Route path="/cohere-costos" element={<CohereCostos />} />
          <Route path="/valor-agregado" element={<ValorAgregado />} />
          <Route path="/ocr-core" element={<OcrCore />} />
          <Route path="/identificacion-imagenes/problema" element={<IdentificacionImagenesProblema />} />
          <Route path="/identificacion-imagenes/proceso" element={<IdentificacionImagenesProceso />} />
          <Route path="/descripcion/problema" element={<DescripcionProblema />} />
          <Route path="/descripcion/proceso" element={<DescripcionProceso />} />
          <Route path="/calidad-descripciones/problema" element={<CalidadDescripcionesProblema />} />
          <Route path="/calidad-descripciones/proceso" element={<CalidadDescripcionesProceso />} />
          <Route path="/busqueda-semantica/problema" element={<BusquedaSemanticaProblema />} />
          <Route path="/busqueda-semantica/embeddings" element={<BusquedaSemanticaEmbeddings />} />
          <Route path="/busqueda-semantica/vectores-almacenamiento" element={<BusquedaSemanticaVectoresAlmacenamiento />} />
          <Route path="/busqueda-semantica/proceso" element={<BusquedaSemanticaProceso />} />
          <Route path="/ocr-core/antecedentes" element={<OcrCoreAntecedentes />} />
          <Route path="/ocr-core/busqueda-soluciones" element={<OcrCoreBusquedaSoluciones />} />
          <Route path="/ocr-core/modelos-ia" element={<OcrCoreModelosIA />} />
          <Route path="/ocr-core/entrenamiento" element={<OcrCoreEntrenamiento />} />
          <Route path="/identificacion-imagenes/problema/desafios" element={<IdentificacionImagenesProblemaDesafios />} />
          <Route path="/identificacion-imagenes/problema/descripcion" element={<IdentificacionImagenesProblemaDescripcion />} />
          <Route path="/identificacion-imagenes/problema/metodos" element={<IdentificacionImagenesProblemaMetodos />} />
          <Route path="/identificacion-imagenes/proceso/investigacion" element={<IdentificacionImagenesProcesoInvestigacion />} />
          <Route path="/identificacion-imagenes/proceso/resultados" element={<IdentificacionImagenesProcesoResultados />} />
          <Route path="/identificacion-imagenes/proceso/tecnicas" element={<IdentificacionImagenesProcesoTecnicas />} />
          <Route path="/descripcion-problema/complicaciones" element={<DescripcionProblemaComplicaciones />} />
          <Route path="/descripcion-problema/procesos-anteriores" element={<DescripcionProblemaProcesosAnteriores />} />
          <Route path="/descripcion-proceso/flujo" element={<DescripcionProcesoFlujo />} />
          <Route path="/descripcion-proceso/metodos" element={<DescripcionProcesoMetodos />} />
          <Route path="/descripcion-proceso/optimizacion" element={<DescripcionProcesoOptimizacion />} />
          <Route path="/descripcion-problema/limitaciones" element={<DescripcionProblemaLimitaciones />} />
          <Route path="/calidad-descripciones/problema/desafios" element={<CalidadDescripcionesProblemaDesafios />} />
          <Route path="/calidad-descripciones/problema/evaluacion" element={<CalidadDescripcionesProblemaEvaluacion />} />
          <Route path="/calidad-descripciones/problema/metricas" element={<CalidadDescripcionesProblemaMetricas />} />
          <Route path="/calidad-descripciones/proceso/iteraciones" element={<CalidadDescripcionesProcesoIteraciones />} />
          <Route path="/calidad-descripciones/proceso/metodologia" element={<CalidadDescripcionesProcesoMetodologia />} />
          <Route path="/calidad-descripciones/proceso/validacion" element={<CalidadDescripcionesProcesoValidacion />} />  
          <Route path="/busqueda-semantica/issues-soluciones" element={<ProblemasCoherePinecone />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
