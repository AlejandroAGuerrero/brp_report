import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Modal, IconButton, Grid, CircularProgress, Tooltip, Link, Checkbox, FormControlLabel, FormGroup, Menu, MenuItem, Badge } from '@mui/material';
import ApiIcon from '@mui/icons-material/Api';
import StorageIcon from '@mui/icons-material/Storage';
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import PsychologyIcon from '@mui/icons-material/Psychology';
import BarChartIcon from '@mui/icons-material/BarChart';
import DataUsageIcon from '@mui/icons-material/DataUsage';
import CompareIcon from '@mui/icons-material/Compare';
import CloseIcon from '@mui/icons-material/Close';
import TableChartIcon from '@mui/icons-material/TableChart';
import LaunchIcon from '@mui/icons-material/Launch';
import DescriptionIcon from '@mui/icons-material/Description';
import SchoolIcon from '@mui/icons-material/School';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import ImageIcon from '@mui/icons-material/Image';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import FilterListIcon from '@mui/icons-material/FilterList';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte10ABR25_Anibal = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openPrompt1Modal, setOpenPrompt1Modal] = useState(false);
  const [openPrompt2Modal, setOpenPrompt2Modal] = useState(false);
  const [openPrompt4Modal, setOpenPrompt4Modal] = useState(false);
  const [openTablaCompletaModal, setOpenTablaCompletaModal] = useState(false);
  // Estado para el visualizador de imágenes
  const [visualizadorImagen, setVisualizadorImagen] = useState({
    open: false,
    url: '',
    pagina: null
  });
  
  // Estado para los filtros de la tabla
  const [filtros, setFiltros] = useState({
    soloExitososPrompt1: false,
    soloExitososPrompt2: false,
    soloExitososPrompt4: false,
    soloExitosos: false
  });
  
  // Estado para el menú de filtros
  const [anchorElFiltros, setAnchorElFiltros] = useState(null);
  const openFiltros = Boolean(anchorElFiltros);

  // Datos de efectividad de los prompts
  const prompt1SuccessCount = 30;
  const prompt1Percentage = 30;
  
  const prompt2SuccessCount = 38;
  const prompt2Percentage = 38;
  
  const prompt4SuccessCount = 27;
  const prompt4Percentage = 27;

  // Datos de la tabla completa de resultados
  const datosComparativaPrompts = [
    { pagina: 1, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1oMJf9Ut_32PHmumzwB3mDla6Pygji3ft' },
    { pagina: 2, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1R-2RMCosjKMUNVCZ7P2KoSBU513mRbK7' },
    { pagina: 3, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=10egv-W42qs0gs7mJIlM523ic-jrIEeTx' },
    { pagina: 4, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1O6ttJ-eQkE1aANW9eG0zOfrEczoZQiQe' },
    { pagina: 5, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1QUqMJ3gylE2nrEyJpm4C8OOOzSOx6BxK' },
    { pagina: 6, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1LZ8yzhYB6dHg22Md1z5f2pYfhjjqnXF3' },
    { pagina: 7, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=18re8RDSRECRaQ2UsFUGxKTlmVaFd47T3' },
    { pagina: 8, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1yUbx0hbAux4mD-pK-8La_XBYnwiTZTEq' },
    { pagina: 9, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1N9FODkyrXOs4i0U5FVciuE2SbvS5AgEF' },
    { pagina: 10, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=18yOuW1rC7_H8JOm9jj-ske8sIl1KP8DA' },
    { pagina: 11, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1MVaWc759II6wHiF2enQjawABrD4dT3FA' },
    { pagina: 12, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1bYScqcI040ldkytn0ZpMtrm6-wb14upU' },
    { pagina: 13, prompt1: 1, prompt2: 1, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1uqUr58Et03TsqISPGgWtNtZ0qObHggDb' },
    { pagina: 14, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1Xy0_5lr5dUtt3qodxoMvLorF5pTBE-nK' },
    { pagina: 15, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1KoaR5uwuzcNiJGR1gthm8DNR3CNEzslG' },
    { pagina: 16, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1lZKQPMcswiUYWS7D6p-UAxxTQO8PI5c2' },
    { pagina: 17, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=18yCZwrN_RfJJZ0EO6O1aY8CEk7hpH-PP' },
    { pagina: 18, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=19x1Q7e3Lyqd_jrvSLcmncAK4DgESDsw_' },
    { pagina: 19, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1NVNARMp4R13aB-Ff9Hgb3buBZSafITC9' },
    { pagina: 20, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1XTdrHEN_klwf6EX4RPAb9gsIRBJKa6cE' },
    { pagina: 21, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1DOejf7nUKj0zYTQSX1Ln8bkDgD5z-3xD' },
    { pagina: 22, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1xroJ1e5NT8Iy-Z7lQsjgXvsQlR5xTMT2' },
    { pagina: 23, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1D7GNTo5RLSIsr35bH3DGk9jgQMMYhj7w' },
    { pagina: 24, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=13WhIkc6u77VyRR_PSTFRO6oHwCXvSnyx' },
    { pagina: 25, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1tW1JKbZ_nxcHvWbkRgNeTfUVW1RM4zh5' },
    { pagina: 26, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=17YWfyT0GPxqwBs8fgFs_gR5vdzGUZcID' },
    { pagina: 27, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1FRCgwgpB5Lgwiga8-t-kQ3fRgfbZnJRp' },
    { pagina: 28, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1dM9T1AwuQvRiwVwofNCqvzWM7o7bSFNO' },
    { pagina: 29, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1wE8MncLtUHc5FdfWV1hqtFTmq7Klb4oZ' },
    { pagina: 30, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1QJzczb5m9KD3chRFqanw_pnhMy2D2qo1' },
    { pagina: 31, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1o_y-4VvY4j5ZxPvmEBXhlRM7ICocD29D' },
    { pagina: 32, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1mztUcWolzaaHiiLzGyc963ql_hoEdw76' },
    { pagina: 33, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1OXI3ja8tRGG0UnRkUpfjPe4PqGM0fN1y' },
    { pagina: 34, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1wjjAufQE1N634N2jOYxD-bzpkhb7E8B5' },
    { pagina: 35, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1MQGdFpyv4JCYLUHe9-sLQfL3skYExnbL' },
    { pagina: 36, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1f7RVogY0m_O3jmY3SqAqB0ATZFaWF6dw' },
    { pagina: 37, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1x8ZySTDBkVdAzM-o-RHUDhnLOaikONPD' },
    { pagina: 38, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1L7lYLbGIygtVfKYFTuNZoRt5-zCrSZ7H' },
    { pagina: 39, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1nj9emb_s6mrmpsOrFsow3pEWuR-SqtwF' },
    { pagina: 40, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1-JNAk8oGbsVCLXOijarW2T1e-mUuJxh8' },
    { pagina: 41, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1IiozY3lfSliEch3V0jeMrMn6SqpIqeBE' },
    { pagina: 42, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1upoPZ_b24BEEK0B_qHA0c4PQ0avG5bDC' },
    { pagina: 43, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1LBUD0vPEMBf9VCtQPvzEi-NzchAWZKx2' },
    { pagina: 44, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1SpJ72lmamTQ6NZ5FieriypQIAhqfDy_4' },
    { pagina: 45, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=14tprVU8qQYhRNGwvJ4bt2lzZsOAf_FFm' },
    { pagina: 46, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=16ubWakI6GzaXbvxqmOvXY9nAiSRVzAp6' },
    { pagina: 47, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1CvxI1UB0q8boDGCdJnoQUGdoFtXrPSzV' },
    { pagina: 48, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1PLbcW9LQMxVNzLdbJB0uB0uumtbk-8sz' },
    { pagina: 49, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1aHeypQlhb9nMzDfaxb3NQhFT9d4zduGx' },
    { pagina: 50, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1FH0cZ1c4Jb-NHlof-MkRxT1-68VhUr2e' },
    { pagina: 51, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1WxqueIBIpn3KCEryfKFCKyWP4PKQU4Qe' },
    { pagina: 52, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1dTXpqPKvxYzt4CdUoknpW7Nr3iBvYeaF' },
    { pagina: 53, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1T46_VkmLhziLApwK02m7YeOTEDLKr44t' },
    { pagina: 54, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1n85rs5bnwk-UwkFSt-HBPFXDMQ13Sf-l' },
    { pagina: 55, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1eZwKBa26iRup71K3dLhF2wk0CFbHya-Q' },
    { pagina: 56, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1Ls3WuVRZmTa3PbRWx4W3vgwOigFG_VwL' },
    { pagina: 57, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1-JNAk8oGbsVCLXOijarW2T1e-mUuJxh8' },
    { pagina: 58, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1lv-902U8w2u7cxysEGqqyDfKx7m0mon5' },
    { pagina: 59, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=16KOaGt7vC9BwRZRGYIsfKaNw-q-mbAnV' },
    { pagina: 60, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1nYzfyEuC9udOY6NWzQNienGp_ORvqjyW' },
    { pagina: 61, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1aLKXdFEctLl_0DKLJpQKxcCy3yCttn_V' },
    { pagina: 62, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1s3fmQe7T_v9p1qjt-DkO28nhVveHxP4I' },
    { pagina: 63, prompt1: 1, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1Xbp0ugaEq98VFRF6nNmJ5VBAeu3Iny5Y' },
    { pagina: 64, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1stTU2xBM6Q7yTX2yMdsnCSCo_niTf5PT' },
    { pagina: 65, prompt1: 1, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1SepkVQa_BFmECWWtqzyOaw3reFSJPWU7' },
    { pagina: 66, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1sPhOP9qqXWcshIxzHK53ceGrsfgC5fK0' },
    { pagina: 67, prompt1: 1, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1nYxqxqe-sqliOoS5pvMW9m9rhujvojEa' },
    { pagina: 68, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1FNwWIyaeJL_MMvg7iJfpL4WI54OvX1x9' },
    { pagina: 69, prompt1: 1, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1ynCiB3c9HI_u7y1tboQlTbXMKpZSkSSk' },
    { pagina: 70, prompt1: 1, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=11c3uYmtS_doWAvyzJRLhec3aTWntUGWu' },
    { pagina: 71, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1Tw9bePtoXS9svkMdK0ZRhKN96aL5Glnr' },
    { pagina: 72, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1k6QIANY5t1uDqQkDPV74jHXbieuxwu6y' },
    { pagina: 73, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=10QpJgt10LT_NdDdusETcxsN3tgTF6dQx' },
    { pagina: 74, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1vwUQ4sFuEzCXnFKmlEa3YwnGjcHll2RI' },
    { pagina: 75, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1PpKRIgxPOmxXDgfPB9M2vNaUjdFD8yok' },
    { pagina: 76, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1OjfUtv4ZWLvK11COEDJtEnSWBLBUaF8s' },
    { pagina: 77, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1beDTnWr5AJJ--PaxY5JvM7tvLbRzRl0Y' },
    { pagina: 78, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1hpnxm_nqfgFfqKr5HLt9VaueHUCX0J8Q' },
    { pagina: 79, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=18Y-jWotJj-v-SnNY81Ks4B8Np-JPG7Oi' },
    { pagina: 80, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1Tyo8RiG4JcqLEg9w1yaKTkd0f7syAA-v' },
    { pagina: 81, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1teplaEhrcbdhX3yrjDastZtwR38CxhQ7' },
    { pagina: 82, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1w0iILWaAMQ5JnoFXjIR8juHEOLIJPHL_' },
    { pagina: 83, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=16p_rPUpPIZCIWlsKidTbBXAjEiTuBkNp' },
    { pagina: 84, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1PWEUdchbHk0h75V_eUlBPvs9fPvXL-OQ' },
    { pagina: 85, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1sow1Nn_j2e9SnThbB7gVhMuw8uIVZ5l5' },
    { pagina: 86, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1p1Jh5Z7xYnhGueoIeq8Zfd0Q0O9lI0ek' },
    { pagina: 87, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1zz6opNCHVm_AJumq5YQmjeViYUOKVdPa' },
    { pagina: 88, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1Ndv0dapDHqEhk6Za2_HB7rKQ7-dsrphl' },
    { pagina: 89, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1HYNT88V8idxUw_k-J3IxhqzJYmnHk0Wc' },
    { pagina: 90, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1uENJ-qpaKEqTQ-65xWBiW0pEBuC-bZmQ' },
    { pagina: 91, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=12M5lAWgQ94FOzzA74UvR3B7vUAE9UBOO' },
    { pagina: 92, prompt1: 0, prompt2: 1, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1ZXVbnAJI_rKhmdch05illzrOVsnioJjR' },
    { pagina: 93, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=16lMMWoZVyz60emEpHzd615euZ2WN16Eu' },
    { pagina: 94, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1_9p77yBmh-99cUtHZ9iT4v7ktayMqgqB' },
    { pagina: 95, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1YkFnSEwaILN6ixr2l0JANsejEKIzhtAZ' },
    { pagina: 96, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1e2bv-8q05Bt_Bc_atHX2if0-75-SJvUU' },
    { pagina: 97, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 1, link: 'https://drive.google.com/uc?export=view&id=1tRbrxjUEryovsZnszm3CICzRv_RZrsTg' },
    { pagina: 98, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1QfvCUNd-bLtddfaJIJSpiOadsL8klK75' },
    { pagina: 99, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1YZmRIW3Lt8Z3DvkapPxzEDM5ulStpyOP' },
    { pagina: 100, prompt1: 0, prompt2: 0, prompt3: 0, prompt4: 0, link: 'https://drive.google.com/uc?export=view&id=1NsJYCyTzTxS4M_sgebFNt-bVZGBEaPBr' }
  ];

  // Datos de clasificación de páginas
  const datosTiposPaginas = [
    { prompt: "Prompt 1", tipo: "Página en dos columnas e imágenes", cantidad: 93 },
    { prompt: "Prompt 2", tipo: "Página con imagen central y texto en columnas", cantidad: 79 },
    { prompt: "Prompt 4", tipo: "Página con imagen dominante", cantidad: 100 }
  ];

  // Estilos para los modales
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80%',
    maxWidth: 700,
    maxHeight: '80vh',
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 24,
    p: 0,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  };

  const modalContentStyle = {
    p: 3,
    overflowY: 'auto'
  };

  const modalHeaderStyle = {
    p: 2,
    background: 'linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%)',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const largeModalStyle = {
    ...modalStyle,
    width: '90%',
    maxWidth: 1000,
  };

  // Estilos para el modal de visualización de imágenes
  const imagenModalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    maxWidth: '90%',
    maxHeight: '90vh',
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 24,
    p: 0,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  };

  // Función para filtrar datos según los filtros activos
  const datosFiltrados = React.useMemo(() => {
    let datos = [...datosComparativaPrompts];
    
    if (filtros.soloExitososPrompt1) {
      datos = datos.filter(item => item.prompt1 === 1);
    }
    
    if (filtros.soloExitososPrompt2) {
      datos = datos.filter(item => item.prompt2 === 1);
    }
    
    if (filtros.soloExitososPrompt4) {
      datos = datos.filter(item => item.prompt4 === 1);
    }
    
    if (filtros.soloExitosos) {
      datos = datos.filter(item => item.prompt1 === 1 || item.prompt2 === 1 || item.prompt4 === 1);
    }
    
    return datos;
  }, [datosComparativaPrompts, filtros]);

  // Manejador para cambiar los filtros
  const handleFiltroChange = (event) => {
    setFiltros({
      ...filtros,
      [event.target.name]: event.target.checked
    });
  };

  // Manejador para abrir el menú de filtros
  const handleClickFiltros = (event) => {
    setAnchorElFiltros(event.currentTarget);
  };
  
  // Manejador para cerrar el menú de filtros
  const handleCloseFiltros = () => {
    setAnchorElFiltros(null);
  };

  // Contar filtros activos
  const filtrosActivos = Object.values(filtros).filter(Boolean).length;

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Análisis de Prompts para Clasificación de Estructuras de Páginas
      </Typography>

      {/* Sección de Resumen de Resultados */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',  
          color: 'white' 
          }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CompareIcon />
            <Typography variant="h6">Resultados de Efectividad de Prompts</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Resumen de resultados obtenidos con los cuatro prompts evaluados para la clasificación
            de estructuras de páginas:
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                  <CircularProgress
                    variant="determinate"
                    value={prompt1Percentage}
                    size={80}
                    thickness={4}
                    sx={{ color: '#3b82f6' }}
                  />
                  <Box
                    sx={{
                      top: 0,
                      left: 0,
                      bottom: 0,
                      right: 0,
                      position: 'absolute',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography variant="h4" component="div" sx={{ color: '#3b82f6' }}>
                      {prompt1Percentage}%
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  Prompt 1
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                  <CircularProgress
                    variant="determinate"
                    value={prompt2Percentage}
                    size={80}
                    thickness={4}
                    sx={{ color: '#26A69A' }}
                  />
                  <Box
                    sx={{
                      top: 0,
                      left: 0,
                      bottom: 0,
                      right: 0,
                      position: 'absolute',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography variant="h4" component="div" sx={{ color: '#26A69A' }}>
                      {prompt2Percentage}%
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  Prompt 2
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                  <CircularProgress
                    variant="determinate"
                    value={prompt4Percentage}
                    size={80}
                    thickness={4}
                    sx={{ color: '#F57C00' }}
                  />
                  <Box
                    sx={{
                      top: 0,
                      left: 0,
                      bottom: 0,
                      right: 0,
                      position: 'absolute',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography variant="h4" component="div" sx={{ color: '#F57C00' }}>
                      {prompt4Percentage}%
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  Prompt 4
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: '#f0f7ff', 
            borderLeft: '4px solid #4070F4',
            p: 2,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Hallazgos Clave
            </Typography>
            <Typography paragraph sx={{ mt: 1 }}>
              • El Prompt 2 muestra la mayor efectividad con un {prompt2Percentage}% de éxito.
            </Typography>
            <Typography paragraph>
              • El Prompt 4 presenta la menor efectividad con un {prompt4Percentage}%.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Clasificación de Páginas */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
          ? 'linear-gradient(90deg, rgb(51, 37, 68) 0%, rgb(46, 25, 58) 100%)'
          : 'linear-gradient(90deg, #7E57C2 0%, #9575CD 100%)', 
          color: 'white' 
          }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ImageIcon />
            <Typography variant="h6">Clasificación de Estructuras de Páginas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Cada prompt clasificó las páginas de manera diferente. A continuación se muestra la distribución 
            de las clasificaciones principales:
          </Typography>

          <TableContainer component={Paper} elevation={2} sx={{ mb: 3, borderRadius: 2, overflow: 'hidden' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f3f4f6' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Prompt</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Tipo de Clasificación</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Cantidad de Páginas</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {datosTiposPaginas.map((row, index) => (
                  <TableRow key={index} sx={{ '&:nth-of-type(odd)': { bgcolor: 'rgba(0, 0, 0, 0.02)' } }}>
                    <TableCell>{row.prompt}</TableCell>
                    <TableCell>{row.tipo}</TableCell>
                    <TableCell>{row.cantidad}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ 
            bgcolor: '#f3f4f6', 
            p: 2,
            borderRadius: 2,
            mt: 3
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Observaciones
            </Typography>
            <Typography paragraph>
              • En el Prompt 1, 93 páginas fueron catalogadas como "Página en dos columnas e imágenes".
            </Typography>
            <Typography paragraph>
              • En el Prompt 2, 79 páginas fueron catalogadas como "Página con imagen central y texto en columnas".
            </Typography>
            <Typography paragraph>
              • En el Prompt 4, 100 páginas fueron catalogadas como "Página con imagen dominante".
            </Typography>
            <Typography>
              • Se recomienda evaluar la precisión de estas clasificaciones y considerar una combinación 
                de enfoques para obtener mejores resultados.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección de botones para ver prompts */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
          ? 'linear-gradient(90deg, #1B5E56 0%, #2E7D72 100%)'
          : 'linear-gradient(90deg, #26A69A 0%, #4DB6AC 100%)',
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <FormatQuoteIcon />
            <Typography variant="h6">Prompts Utilizados</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            A continuación se pueden visualizar los diferentes prompts utilizados para la clasificación de
            la estructura de las páginas:
          </Typography>

          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <Button
                variant="contained"
                startIcon={<FormatQuoteIcon />}
                onClick={() => setOpenPrompt1Modal(true)}
                fullWidth
                sx={{ 
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  bgcolor: darkMode === 1 ? '#1E3A8A' : '#3b82f6',
                  '&:hover': { 
                  bgcolor: darkMode === 1 ? '#1E40AF' : '#2563eb' 
                  }
                }}
              >
                Ver Prompt 1 (30%)
              </Button>
            </Grid>
            <Grid item xs={12} md={4}>
              <Button
                variant="contained"
                startIcon={<FormatQuoteIcon />}
                onClick={() => setOpenPrompt2Modal(true)}
                fullWidth
                sx={{ 
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  bgcolor: darkMode === 1 ? '#1B5E56' : '#26A69A',
                  '&:hover': { 
                  bgcolor: darkMode === 1 ? '#2E7D72' : '#1E8E83' 
                  }
                }}
              >
                Ver Prompt 2 (38%)
              </Button>
            </Grid>
            <Grid item xs={12} md={4}>
              <Button
                variant="contained"
                startIcon={<FormatQuoteIcon />}
                onClick={() => setOpenPrompt4Modal(true)}
                fullWidth
                sx={{ 
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  bgcolor: darkMode === 1 ? '#BF5F00' : '#F57C00',
                  '&:hover': { 
                  bgcolor: darkMode === 1 ? '#CC6600' : '#E26A00' 
                  }
                }}
              >
                Ver Prompt 4 (27%)
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Sección de Resultados Comparativos de Prompts */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
          ? 'linear-gradient(90deg, #BF5F00 0%, #CC6600 100%)'
          : 'linear-gradient(90deg, #F57C00 0%, #FF9800 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <BarChartIcon />
            <Typography variant="h6">Resultados Comparativos de Prompts</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            A continuación se presentan los resultados de efectividad de los cuatro prompts diseñados para la clasificación
            de estructuras de páginas:
          </Typography>

          <Box sx={{ 
            bgcolor: '#fff8e1', 
            borderLeft: '4px solid #F57C00',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <TableContainer component={Paper} elevation={2} sx={{ mb: 3, borderRadius: 2, overflow: 'hidden' }}>
              <Table>
                <TableHead sx={{ bgcolor: '#f3f4f6' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>Prompt</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Efectividad</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Observación Principal</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow sx={{ '&:nth-of-type(odd)': { bgcolor: 'rgba(0, 0, 0, 0.02)' } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <FormatQuoteIcon sx={{ color: '#3b82f6', mr: 1, fontSize: 20 }} />
                        Prompt 1
                      </Box>
                    </TableCell>
                    <TableCell>{prompt1Percentage}%</TableCell>
                    <TableCell>93 páginas catalogadas como "Página en dos columnas e imágenes"</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <FormatQuoteIcon sx={{ color: '#26A69A', mr: 1, fontSize: 20 }} />
                        Prompt 2
                      </Box>
                    </TableCell>
                    <TableCell>{prompt2Percentage}%</TableCell>
                    <TableCell>79 páginas catalogadas como "Página con imagen central y texto en columnas"</TableCell>
                  </TableRow>
                  <TableRow sx={{ '&:nth-of-type(odd)': { bgcolor: 'rgba(0, 0, 0, 0.02)' } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <FormatQuoteIcon sx={{ color: '#F57C00', mr: 1, fontSize: 20 }} />
                        Prompt 4
                      </Box>
                    </TableCell>
                    <TableCell>{prompt4Percentage}%</TableCell>
                    <TableCell>Sin observaciones específicas destacables</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              color="warning"
              startIcon={<TableChartIcon />}
              onClick={() => setOpenTablaCompletaModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#BF5F00' : '#F57C00',
                '&:hover': { 
                bgcolor: darkMode === 1 ? '#CC6600' : '#E26A00' 
                }
              }}
            >
              Ver tabla completa de resultados
            </Button>
          </Box>

          <Box sx={{ 
            bgcolor: '#f3f4f6', 
            p: 2,
            borderRadius: 2,
            mt: 4
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Conclusiones de la Prueba de Prompts
            </Typography>
            <Typography paragraph>
              • El Prompt 2 mostró la mayor efectividad con un {prompt2Percentage}% de éxito.
            </Typography>
            <Typography paragraph>
              • El Prompt 4 presentó la menor efectividad con un {prompt4Percentage}%.
            </Typography>
            <Typography>
              • Se recomienda una combinación del Prompt 2 y Prompt 4 para obtener mejores resultados en la clasificación de estructuras.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Modal para la tabla completa de resultados */}
      <Modal
        open={openTablaCompletaModal}
        onClose={() => setOpenTablaCompletaModal(false)}
        aria-labelledby="modal-tabla-completa"
      >
        <Box sx={largeModalStyle}>
          {/* Header del modal con modo oscuro */}
          <Box sx={{
            ...modalHeaderStyle, 
            background: darkMode === 1
              ? 'linear-gradient(90deg, #BF5F00 0%, #CC6600 100%)'
              : 'linear-gradient(90deg, #F57C00 0%, #FF9800 100%)'
          }}>
            <Typography variant="h6" id="modal-tabla-completa">
              Comparativa Completa de Resultados de Prompts
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenTablaCompletaModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          {/* Contenido del modal con fondo adaptativo */}
          <Box sx={{
            ...modalContentStyle,
            bgcolor: darkMode === 1 ? '#1a1a1a' : 'background.paper',
            color: darkMode === 1 ? 'white' : 'inherit'
          }}>
            {/* Controles de filtro */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' 
                }}
              >
                Mostrando {datosFiltrados.length} de {datosComparativaPrompts.length} páginas
              </Typography>
              
              <Box>
                <Tooltip title="Filtrar resultados">
                  <IconButton 
                    onClick={handleClickFiltros}
                    size="small"
                    aria-label="filtrar"
                    sx={{ 
                      ml: 1,
                      color: darkMode === 1 ? '#60a5fa' : 'primary.main',
                      '&:hover': {
                        bgcolor: darkMode === 1 ? 'rgba(96, 165, 250, 0.1)' : 'rgba(25, 118, 210, 0.04)'
                      }
                    }}
                  >
                    <Badge badgeContent={filtrosActivos} color="error" invisible={filtrosActivos === 0}>
                      <FilterListIcon />
                    </Badge>
                  </IconButton>
                </Tooltip>
                
                {/* Menú de filtros con modo oscuro */}
                <Menu
                  anchorEl={anchorElFiltros}
                  open={openFiltros}
                  onClose={handleCloseFiltros}
                  PaperProps={{
                    sx: { 
                      mt: 1,
                      minWidth: 240,
                      boxShadow: darkMode === 1 
                        ? '0px 2px 8px rgba(0,0,0,0.5)' 
                        : '0px 2px 8px rgba(0,0,0,0.15)',
                      borderRadius: 2,
                      bgcolor: darkMode === 1 ? '#2a2a2a' : 'background.paper',
                      color: darkMode === 1 ? 'white' : 'inherit'
                    }
                  }}
                >
                  <Box sx={{ 
                    px: 2, 
                    py: 1, 
                    borderBottom: darkMode === 1 ? '1px solid #444' : '1px solid #eee' 
                  }}>
                    <Typography variant="subtitle2" fontWeight="medium">
                      Filtros
                    </Typography>
                  </Box>
                  
                  {/* MenuItem Prompt 1 */}
                  <MenuItem dense sx={{ 
                    color: darkMode === 1 ? '#60a5fa' : '#3b82f6',
                    '&:hover': {
                      bgcolor: darkMode === 1 ? 'rgba(96, 165, 250, 0.1)' : 'rgba(59, 130, 246, 0.04)'
                    }
                  }}>
                    <FormControlLabel
                      control={
                        <Checkbox 
                          checked={filtros.soloExitososPrompt1}
                          onChange={handleFiltroChange}
                          name="soloExitososPrompt1"
                          size="small"
                          sx={{ 
                            color: darkMode === 1 ? '#60a5fa' : '#3b82f6', 
                            '&.Mui-checked': { 
                              color: darkMode === 1 ? '#60a5fa' : '#3b82f6' 
                            } 
                          }}
                        />
                      }
                      label="Solo éxitos Prompt 1"
                      sx={{ width: '100%', m: 0 }}
                    />
                  </MenuItem>
                  
                  {/* MenuItem Prompt 2 */}
                  <MenuItem dense sx={{ 
                    color: darkMode === 1 ? '#4ade80' : '#26A69A',
                    '&:hover': {
                      bgcolor: darkMode === 1 ? 'rgba(74, 222, 128, 0.1)' : 'rgba(38, 166, 154, 0.04)'
                    }
                  }}>
                    <FormControlLabel
                      control={
                        <Checkbox 
                          checked={filtros.soloExitososPrompt2}
                          onChange={handleFiltroChange}
                          name="soloExitososPrompt2"
                          size="small"
                          sx={{ 
                            color: darkMode === 1 ? '#4ade80' : '#26A69A', 
                            '&.Mui-checked': { 
                              color: darkMode === 1 ? '#4ade80' : '#26A69A' 
                            } 
                          }}
                        />
                      }
                      label="Solo éxitos Prompt 2"
                      sx={{ width: '100%', m: 0 }}
                    />
                  </MenuItem>
                  
                  {/* MenuItem Prompt 4 */}
                  <MenuItem dense sx={{ 
                    color: darkMode === 1 ? '#fb923c' : '#F57C00',
                    '&:hover': {
                      bgcolor: darkMode === 1 ? 'rgba(251, 146, 60, 0.1)' : 'rgba(245, 124, 0, 0.04)'
                    }
                  }}>
                    <FormControlLabel
                      control={
                        <Checkbox 
                          checked={filtros.soloExitososPrompt4}
                          onChange={handleFiltroChange}
                          name="soloExitososPrompt4"
                          size="small"
                          sx={{ 
                            color: darkMode === 1 ? '#fb923c' : '#F57C00', 
                            '&.Mui-checked': { 
                              color: darkMode === 1 ? '#fb923c' : '#F57C00' 
                            } 
                          }}
                        />
                      }
                      label="Solo éxitos Prompt 4"
                      sx={{ width: '100%', m: 0 }}
                    />
                  </MenuItem>
                  
                  <Box sx={{ 
                    borderTop: darkMode === 1 ? '1px solid #444' : '1px solid #eee' 
                  }}>
                    <MenuItem dense sx={{
                      '&:hover': {
                        bgcolor: darkMode === 1 ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)'
                      }
                    }}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={filtros.soloExitosos}
                            onChange={handleFiltroChange}
                            name="soloExitosos"
                            size="small"
                            sx={{
                              color: darkMode === 1 ? '#b0b0b0' : 'inherit',
                              '&.Mui-checked': { 
                                color: darkMode === 1 ? '#60a5fa' : 'primary.main' 
                              }
                            }}
                          />
                        }
                        label="Páginas con al menos un éxito"
                        sx={{ width: '100%', m: 0 }}
                      />
                    </MenuItem>
                  </Box>
                </Menu>
              </Box>
            </Box>
            
            {/* Tabla con modo oscuro */}
            <TableContainer sx={{
              bgcolor: darkMode === 1 ? '#2a2a2a' : 'background.paper',
              borderRadius: 1
            }}>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{
                    backgroundColor: darkMode === 1 ? '#1565c0' : '#1976d2'
                  }}>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Página</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Prompt 1</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Prompt 2</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Prompt 3</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Prompt 4</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Ver imagen</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {datosFiltrados.map((row) => (
                    <TableRow 
                      key={row.pagina}
                      sx={{
                        '&:nth-of-type(odd)': {
                          bgcolor: darkMode === 1 ? '#333' : 'rgba(0, 0, 0, 0.02)'
                        },
                        '&:hover': {
                          bgcolor: darkMode === 1 ? '#444' : 'rgba(0, 0, 0, 0.04)'
                        }
                      }}
                    >
                      <TableCell 
                        component="th" 
                        scope="row"
                        sx={{ color: darkMode === 1 ? 'white' : 'inherit' }}
                      >
                        {row.pagina}
                      </TableCell>
                      <TableCell sx={{ color: darkMode === 1 ? 'white' : 'inherit' }}>
                        {row.prompt1 ? 'Sí' : 'No'}
                      </TableCell>
                      <TableCell sx={{ color: darkMode === 1 ? 'white' : 'inherit' }}>
                        {row.prompt2 ? 'Sí' : 'No'}
                      </TableCell>
                      <TableCell sx={{ color: darkMode === 1 ? 'white' : 'inherit' }}>
                        {row.prompt3 ? 'Sí' : 'No'}
                      </TableCell>
                      <TableCell sx={{ color: darkMode === 1 ? 'white' : 'inherit' }}>
                        {row.prompt4 ? 'Sí' : 'No'}
                      </TableCell>
                      <TableCell>
                        <IconButton 
                          size="small" 
                          onClick={() => setVisualizadorImagen({
                            open: true,
                            url: row.link,
                            pagina: row.pagina
                          })}
                          sx={{
                            color: darkMode === 1 ? '#60a5fa' : 'primary.main',
                            '&:hover': {
                              bgcolor: darkMode === 1 ? 'rgba(96, 165, 250, 0.1)' : 'rgba(25, 118, 210, 0.04)'
                            }
                          }}
                        >
                          <ZoomInIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' 
                }}
              >
                Resultado final: Prompt 1 ({prompt1Percentage}%) - Prompt 2 ({prompt2Percentage}%) - Prompt 4 ({prompt4Percentage}%)
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Modal para visualizar las imágenes */}
      <Modal
        open={visualizadorImagen.open}
        onClose={() => setVisualizadorImagen({ ...visualizadorImagen, open: false })}
        aria-labelledby="modal-imagen-preview"
      >
        <Box sx={imagenModalStyle}>
          <Box sx={{...modalHeaderStyle, background: 'linear-gradient(90deg, #3949AB 0%, #5C6BC0 100%)'}}>
            <Typography variant="h6" id="modal-imagen-preview">
              Visualizador - Página {visualizadorImagen.pagina}
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setVisualizadorImagen({ ...visualizadorImagen, open: false })}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={{ p: 2, textAlign: 'center', maxHeight: 'calc(90vh - 60px)', overflow: 'auto' }}>
            {visualizadorImagen.url && (
              <>
                <Box sx={{ mb: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  <Typography variant="body2" color="text.secondary" align="center">
                    Debido a restricciones de Google Drive, las imágenes no pueden visualizarse directamente. 
                    Por favor utiliza el botón para ver la imagen en una nueva pestaña.
                  </Typography>
                </Box>
                <Button 
                  variant="contained" 
                  color="primary"
                  size="large"
                  startIcon={<LaunchIcon />}
                  href={visualizadorImagen.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ 
                    mb: 2, 
                    bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                    '&:hover': { 
                    bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                    }
                  }}
                >
                  Abrir imagen en nueva pestaña
                </Button>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  height: '300px', 
                  width: '100%',
                  border: '1px dashed #ccc',
                  borderRadius: 2,
                  bgcolor: '#f9f9f9'
                }}>
                  <Stack direction="column" spacing={2} alignItems="center">
                    <ImageIcon sx={{ fontSize: 60, color: '#bdbdbd' }} />
                    <Typography variant="body2" color="text.secondary">
                      Vista previa no disponible
                    </Typography>
                  </Stack>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </Modal>

      {/* Modal para el Prompt 1 */}
      <Modal
        open={openPrompt1Modal}
        onClose={() => setOpenPrompt1Modal(false)}
        aria-labelledby="modal-prompt1"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-prompt1">
              Prompt 1 - Efectividad: 30%
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPrompt1Modal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Rol:
            </Typography>
            <Typography paragraph>
              Eres un analista experto en diseño editorial y maquetación de libros, con un ojo clínico para identificar la estructura visual predominante.
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Contexto:
            </Typography>
            <Typography paragraph>
              Tu tarea es analizar detenidamente la siguiente página de un libro para identificar su estructura visual principal. Debes evaluar la disposición y la jerarquía de los elementos textuales y gráficos para determinar el diseño general. Presta especial atención a la distribución del texto en columnas y la ubicación de las imágenes en relación con el texto.
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Objetivo:
            </Typography>
            <Typography paragraph>
              Describe la estructura predominante de la página en una única frase, seleccionando la opción más precisa de la siguiente lista y respondiendo únicamente con la letra correspondiente:
            </Typography>
            
            <Typography component="div" sx={{ pl: 2, mb: 2 }}>
              <Typography paragraph sx={{ mb: 0.5 }}>a) Página con dos columnas</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>b) Página con tres columnas</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>c) Página con dos columnas e imágenes (las imágenes están integradas o adyacentes al texto en las columnas)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>d) Página con tres columnas e imágenes (las imágenes están integradas o adyacentes al texto en las columnas)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>e) Página con imagen central y texto en columnas (una imagen grande domina el centro de la página, con bloques de texto dispuestos en columnas alrededor)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>f) Página estándar (predomina un bloque de texto principal, con imágenes pequeñas o sin imágenes, sin una clara división en columnas)</Typography>
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Consideraciones importantes para la clasificación:
            </Typography>
            <Typography component="div" sx={{ pl: 2 }}>
              <Typography paragraph sx={{ mb: 0.5 }}>- Prioriza la estructura general del texto. ¿El texto fluye en una o varias columnas?</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Para la opción "página con imagen central y texto en columnas", la imagen central debe ser claramente el elemento dominante y ocupar una porción significativa del espacio central, con el texto organizado en columnas distintas a su alrededor.</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Si las imágenes están integradas dentro de las columnas de texto o son adyacentes a ellas, considera las opciones con "e imágenes".</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- La "página estándar" se refiere a un diseño más tradicional con un bloque de texto principal y posiblemente algunas imágenes más pequeñas que no definen la estructura principal en columnas.</Typography>
            </Typography>
          </Box>
        </Box>
      </Modal>

      {/* Modal para el Prompt 2 */}
      <Modal
        open={openPrompt2Modal}
        onClose={() => setOpenPrompt2Modal(false)}
        aria-labelledby="modal-prompt2"
      >
        <Box sx={modalStyle}>
          <Box sx={{...modalHeaderStyle, background: 'linear-gradient(90deg, #26A69A 0%, #4DB6AC 100%)'}}>
            <Typography variant="h6" id="modal-prompt2">
              Prompt 2 - Efectividad: 38%
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPrompt2Modal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ color: '#26A69A', mb: 1 }}>
              Observaciones: 79 páginas fueron catalogadas como "Página con imagen central y texto en columnas"
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Rol:
            </Typography>
            <Typography paragraph>
              Eres un analista experto en diseño editorial y maquetación de libros, con un ojo clínico para identificar la estructura visual predominante.
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Contexto:
            </Typography>
            <Typography paragraph>
              Tu tarea es analizar detenidamente la siguiente página de un libro para identificar su estructura visual principal. Debes evaluar la disposición y la jerarquía de los elementos textuales y gráficos para determinar el diseño general. Presta especial atención a la cantidad de bloques de texto verticales principales (columnas) y a la presencia de imágenes, especialmente si hay una imagen central dominante.
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Objetivo:
            </Typography>
            <Typography paragraph>
              Describe la estructura predominante de la página en una única frase, seleccionando la opción más precisa de la siguiente lista y respondiendo únicamente con la letra correspondiente:
            </Typography>
            
            <Typography component="div" sx={{ pl: 2, mb: 2 }}>
              <Typography paragraph sx={{ mb: 0.5 }}>a) Página con dos columnas (el texto se organiza en dos bloques verticales principales que abarcan la mayor parte de la página)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>b) Página con tres columnas (el texto se organiza en tres bloques verticales principales que abarcan la mayor parte de la página)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>c) Página con dos columnas e imágenes (texto en dos columnas con imágenes integradas o adyacentes a las columnas, sin una imagen central dominante)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>d) Página con tres columnas e imágenes (texto en tres columnas con imágenes integradas o adyacentes a las columnas, sin una imagen central dominante)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>e) Página con imagen central y texto en columnas (una imagen de gran tamaño y visualmente destacada ocupa una porción central significativa de la página, con bloques de texto dispuestos en dos o más columnas a su alrededor)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>f) Página estándar (predomina un bloque de texto principal, con imágenes pequeñas o sin imágenes, sin una clara división en columnas ni una imagen central dominante)</Typography>
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Consideraciones importantes para la clasificación:
            </Typography>
            <Typography component="div" sx={{ pl: 2 }}>
              <Typography paragraph sx={{ mb: 0.5 }}>- Número de Columnas: Identifica la cantidad de bloques de texto verticales principales que dividen la página. Cuenta cuántas veces el flujo principal de texto se divide verticalmente.</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Imagen Central: Determina si existe una única imagen que ocupa una parte central importante de la página y que visualmente es el elemento más destacado. Su tamaño y ubicación son clave. Si hay una imagen central, el texto debe organizarse en columnas *alrededor* de ella.</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Distinción de "Columnas e Imágenes": Las opciones "c" y "d" se refieren a páginas donde las imágenes están integradas dentro del flujo del texto en las columnas o son adyacentes a ellas, pero no hay una única imagen central que domine la composición.</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Predominio: Considera la estructura que predomina en la mayor parte de la página. Si una página tiene principalmente tres columnas, pero una sección tiene una imagen, la clasificación general debería ser "página con tres columnas" (o "con tres columnas e imágenes" si las imágenes son relevantes en esas columnas).</Typography>
            </Typography>
          </Box>
        </Box>
      </Modal>

      {/* Modal para el Prompt 4 */}
      <Modal
        open={openPrompt4Modal}
        onClose={() => setOpenPrompt4Modal(false)}
        aria-labelledby="modal-prompt4"
      >
        <Box sx={modalStyle}>
          <Box sx={{...modalHeaderStyle, background: 'linear-gradient(90deg, #F57C00 0%, #FF9800 100%)'}}>
            <Typography variant="h6" id="modal-prompt4">
              Prompt 4 - Efectividad: 27%
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPrompt4Modal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Objetivo:
            </Typography>
            <Typography paragraph>
              Describe la estructura predominante de la página en una única frase, seleccionando la opción más precisa de la siguiente lista y respondiendo únicamente con la letra correspondiente:
            </Typography>
            
            <Typography component="div" sx={{ pl: 2, mb: 2 }}>
              <Typography paragraph sx={{ mb: 0.5 }}>a) Página con dos columnas (el texto se organiza en dos bloques verticales principales de ancho similar que abarcan la mayor parte de la página, con una separación clara entre ellos)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>b) Página con tres columnas (el texto se organiza en tres bloques verticales principales de ancho similar que abarcan la mayor parte de la página, con una separación clara entre ellos)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>c) Página con dos columnas e imágenes (texto en dos columnas con imágenes de tamaño variable integradas dentro del flujo del texto o ubicadas de forma adyacente a las columnas, sin que una única imagen domine la estructura de la página)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>d) Página con tres columnas e imágenes (texto en tres columnas con imágenes de tamaño variable integradas dentro del flujo del texto o ubicadas de forma adyacente a las columnas, sin que una única imagen domine la estructura de la página)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>e) Página con imagen dominante y texto en columnas (una única imagen de gran tamaño y visualmente destacada ocupa una porción central o superior significativa de la página y es el elemento principal que organiza el texto en dos o más columnas distintas y claramente definidas debajo o a su alrededor)</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>f) Página estándar (predomina un bloque de texto principal que ocupa la mayor parte de la página, con imágenes pequeñas o sin imágenes, sin una clara división en columnas ni una imagen dominante)</Typography>
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Consideraciones importantes para la clasificación:
            </Typography>
            <Typography component="div" sx={{ pl: 2 }}>
              <Typography paragraph sx={{ mb: 0.5 }}>- Imagen Dominante como Organizador del Texto: Para la opción "e", la imagen debe ser tan prominente que la disposición del texto se vea claramente influenciada por su presencia y ubicación. No se trata simplemente de una imagen grande en la página.</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Distinción con "Columnas e Imágenes": En las opciones "c" y "d", las imágenes son elementos secundarios dentro de una estructura de columnas preexistente. No definen la estructura principal.</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Tamaño y Ubicación de la Imagen Dominante: La imagen dominante debe ocupar una porción considerable de la página (idealmente más de la mitad en su dimensión vertical u horizontal) y estar ubicada en el centro o en la parte superior para influir en el flujo del texto.</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Múltiples Imágenes No Son "Imagen Dominante": Si hay varias imágenes grandes en la página, generalmente no se clasifica como "imagen dominante".</Typography>
              <Typography paragraph sx={{ mb: 0.5 }}>- Número y Uniformidad de las Columnas: Sigue siendo importante identificar la cantidad de bloques de texto verticales principales.</Typography>
            </Typography>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte10ABR25_Anibal;
