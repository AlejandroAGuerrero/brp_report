import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Modal, IconButton, Grid, CircularProgress, Tooltip, Menu, MenuItem, Badge, Checkbox, FormControlLabel } from '@mui/material';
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

const Reporte03ABR25 = () => {
  const { darkMode } = useContext(ThemeContext);
  // Estados para controlar los modales
  const [openPrompt1Modal, setOpenPrompt1Modal] = useState(false);
  const [openPrompt2Modal, setOpenPrompt2Modal] = useState(false);
  const [openTablaCompletaModal, setOpenTablaCompletaModal] = useState(false);
  // Nuevo estado para el visualizador de imágenes
  const [visualizadorImagen, setVisualizadorImagen] = useState({
    open: false,
    url: '',
    pagina: null
  });

  // Datos de efectividad de los modelos (tomados del reporte anterior)
  const mistralSuccessCount = 63;
  const mistralPercentage = 63;
  
  const geminiSuccessCount = 65;
  const geminiPercentage = 65;

  // Datos de páginas con y sin imagen central
  const datosImagenCentral = [
    { modelo: 'Gemini', conImagen: '7/31', sinImagen: '58/69' },
    { modelo: 'Mistral', conImagen: '2/31', sinImagen: '61/69' }
  ];

  // Datos de tipos de páginas en el entrenamiento
  const datosTiposPaginas = [
    { tipo: 'Páginas con tres columnas', cantidad: 2 },
    { tipo: 'Páginas estándar con imagen(es)', cantidad: 23 },
    { tipo: 'Páginas con dos columnas', cantidad: 2 },
    { tipo: 'Páginas con dos columnas e imágenes', cantidad: 17 },
    { tipo: 'Páginas con imagen en medio o al centro y en dos columnas', cantidad: 9 },
    { tipo: 'Páginas estándar', cantidad: 25 }
  ];

  // Datos de comparación de prompts
  const datosComparativaPrompts = [
    { pagina: 1, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1oMJf9Ut_32PHmumzwB3mDla6Pygji3ft' },
    { pagina: 2, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1R-2RMCosjKMUNVCZ7P2KoSBU513mRbK7' },
    { pagina: 3, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=10egv-W42qs0gs7mJIlM523ic-jrIEeTx' },
    { pagina: 4, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1O6ttJ-eQkE1aANW9eG0zOfrEczoZQiQe' },
    { pagina: 5, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1QUqMJ3gylE2nrEyJpm4C8OOOzSOx6BxK' },
    { pagina: 6, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1LZ8yzhYB6dHg22Md1z5f2pYfhjjqnXF3' },
    { pagina: 7, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=18re8RDSRECRaQ2UsFUGxKTlmVaFd47T3' },
    { pagina: 8, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1yUbx0hbAux4mD-pK-8La_XBYnwiTZTEq' },
    { pagina: 9, prompt1: 0, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1N9FODkyrXOs4i0U5FVciuE2SbvS5AgEF' },
    { pagina: 10, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=18yOuW1rC7_H8JOm9jj-ske8sIl1KP8DA' },
    { pagina: 11, prompt1: 0, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1MVaWc759II6wHiF2enQjawABrD4dT3FA' },
    { pagina: 12, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1bYScqcI040ldkytn0ZpMtrm6-wb14upU' },
    { pagina: 13, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1uqUr58Et03TsqISPGgWtNtZ0qObHggDb' },
    { pagina: 14, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1Xy0_5lr5dUtt3qodxoMvLorF5pTBE-nK' },
    { pagina: 15, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1KoaR5uwuzcNiJGR1gthm8DNR3CNEzslG' },
    { pagina: 16, prompt1: 0, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1lZKQPMcswiUYWS7D6p-UAxxTQO8PI5c2' },
    { pagina: 17, prompt1: 0, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=18yCZwrN_RfJJZ0EO6O1aY8CEk7hpH-PP' },
    { pagina: 18, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=19x1Q7e3Lyqd_jrvSLcmncAK4DgESDsw_' },
    { pagina: 19, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1NVNARMp4R13aB-Ff9Hgb3buBZSafITC9' },
    { pagina: 20, prompt1: 0, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1XTdrHEN_klwf6EX4RPAb9gsIRBJKa6cE' },
    { pagina: 21, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1DOejf7nUKj0zYTQSX1Ln8bkDgD5z-3xD' },
    { pagina: 22, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1xroJ1e5NT8Iy-Z7lQsjgXvsQlR5xTMT2' },
    { pagina: 23, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1D7GNTo5RLSIsr35bH3DGk9jgQMMYhj7w' },
    { pagina: 24, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=13WhIkc6u77VyRR_PSTFRO6oHwCXvSnyx' },
    { pagina: 25, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1tW1JKbZ_nxcHvWbkRgNeTfUVW1RM4zh5' },
    { pagina: 26, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=17YWfyT0GPxqwBs8fgFs_gR5vdzGUZcID' },
    { pagina: 27, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1FRCgwgpB5Lgwiga8-t-kQ3fRgfbZnJRp' },
    { pagina: 28, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1dM9T1AwuQvRiwVwofNCqvzWM7o7bSFNO' },
    { pagina: 29, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1wE8MncLtUHc5FdfWV1hqtFTmq7Klb4oZ' },
    { pagina: 30, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1QJzczb5m9KD3chRFqanw_pnhMy2D2qo1' },
    { pagina: 31, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1o_y-4VvY4j5ZxPvmEBXhlRM7ICocD29D' },
    { pagina: 32, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1mztUcWolzaaHiiLzGyc963ql_hoEdw76' },
    { pagina: 33, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1OXI3ja8tRGG0UnRkUpfjPe4PqGM0fN1y' },
    { pagina: 34, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1wjjAufQE1N634N2jOYxD-bzpkhb7E8B5' },
    { pagina: 35, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1MQGdFpyv4JCYLUHe9-sLQfL3skYExnbL' },
    { pagina: 36, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1f7RVogY0m_O3jmY3SqAqB0ATZFaWF6dw' },
    { pagina: 37, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1x8ZySTDBkVdAzM-o-RHUDhnLOaikONPD' },
    { pagina: 38, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1L7lYLbGIygtVfKYFTuNZoRt5-zCrSZ7H' },
    { pagina: 39, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1nj9emb_s6mrmpsOrFsow3pEWuR-SqtwF' },
    { pagina: 40, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1-JNAk8oGbsVCLXOijarW2T1e-mUuJxh8' },
    { pagina: 41, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1IiozY3lfSliEch3V0jeMrMn6SqpIqeBE' },
    { pagina: 42, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1upoPZ_b24BEEK0B_qHA0c4PQ0avG5bDC' },
    { pagina: 43, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1LBUD0vPEMBf9VCtQPvzEi-NzchAWZKx2' },
    { pagina: 44, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1SpJ72lmamTQ6NZ5FieriypQIAhqfDy_4' },
    { pagina: 45, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=14tprVU8qQYhRNGwvJ4bt2lzZsOAf_FFm' },
    { pagina: 46, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=16ubWakI6GzaXbvxqmOvXY9nAiSRVzAp6' },
    { pagina: 47, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1CvxI1UB0q8boDGCdJnoQUGdoFtXrPSzV' },
    { pagina: 48, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1PLbcW9LQMxVNzLdbJB0uB0uumtbk-8sz' },
    { pagina: 49, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1aHeypQlhb9nMzDfaxb3NQhFT9d4zduGx' },
    { pagina: 50, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1FH0cZ1c4Jb-NHlof-MkRxT1-68VhUr2e' },
    { pagina: 51, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1WxqueIBIpn3KCEryfKFCKyWP4PKQU4Qe' },
    { pagina: 52, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1dTXpqPKvxYzt4CdUoknpW7Nr3iBvYeaF' },
    { pagina: 53, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1T46_VkmLhziLApwK02m7YeOTEDLKr44t' },
    { pagina: 54, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1n85rs5bnwk-UwkFSt-HBPFXDMQ13Sf-l' },
    { pagina: 55, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1eZwKBa26iRup71K3dLhF2wk0CFbHya-Q' },
    { pagina: 56, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1Ls3WuVRZmTa3PbRWx4W3vgwOigFG_VwL' },
    { pagina: 57, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1-JNAk8oGbsVCLXOijarW2T1e-mUuJxh8' },
    { pagina: 58, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1lv-902U8w2u7cxysEGqqyDfKx7m0mon5' },
    { pagina: 59, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=16KOaGt7vC9BwRZRGYIsfKaNw-q-mbAnV' },
    { pagina: 60, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1nYzfyEuC9udOY6NWzQNienGp_ORvqjyW' },
    { pagina: 61, prompt1: 1, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1aLKXdFEctLl_0DKLJpQKxcCy3yCttn_V' },
    { pagina: 62, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1s3fmQe7T_v9p1qjt-DkO28nhVveHxP4I' },
    { pagina: 63, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1Xbp0ugaEq98VFRF6nNmJ5VBAeu3Iny5Y' },
    { pagina: 64, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1stTU2xBM6Q7yTX2yMdsnCSCo_niTf5PT' },
    { pagina: 65, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1SepkVQa_BFmECWWtqzyOaw3reFSJPWU7' },
    { pagina: 66, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1sPhOP9qqXWcshIxzHK53ceGrsfgC5fK0' },
    { pagina: 67, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1nYxqxqe-sqliOoS5pvMW9m9rhujvojEa' },
    { pagina: 68, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1FNwWIyaeJL_MMvg7iJfpL4WI54OvX1x9' },
    { pagina: 69, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1ynCiB3c9HI_u7y1tboQlTbXMKpZSkSSk' },
    { pagina: 70, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=11c3uYmtS_doWAvyzJRLhec3aTWntUGWu' },
    { pagina: 71, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1Tw9bePtoXS9svkMdK0ZRhKN96aL5Glnr' },
    { pagina: 72, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1k6QIANY5t1uDqQkDPV74jHXbieuxwu6y' },
    { pagina: 73, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=10QpJgt10LT_NdDdusETcxsN3tgTF6dQx' },
    { pagina: 74, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1vwUQ4sFuEzCXnFKmlEa3YwnGjcHll2RI' },
    { pagina: 75, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1PpKRIgxPOmxXDgfPB9M2vNaUjdFD8yok' },
    { pagina: 76, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1OjfUtv4ZWLvK11COEDJtEnSWBLBUaF8s' },
    { pagina: 77, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1beDTnWr5AJJ--PaxY5JvM7tvLbRzRl0Y' },
    { pagina: 78, prompt1: 0, prompt2: 1, link: 'https://drive.google.com/uc?export=view&id=1hpnxm_nqfgFfqKr5HLt9VaueHUCX0J8Q' },
    { pagina: 79, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=18Y-jWotJj-v-SnNY81Ks4B8Np-JPG7Oi' },
    { pagina: 80, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1Tyo8RiG4JcqLEg9w1yaKTkd0f7syAA-v' },
    { pagina: 81, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1teplaEhrcbdhX3yrjDastZtwR38CxhQ7' },
    { pagina: 82, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1w0iILWaAMQ5JnoFXjIR8juHEOLIJPHL_' },
    { pagina: 83, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=16p_rPUpPIZCIWlsKidTbBXAjEiTuBkNp' },
    { pagina: 84, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1PWEUdchbHk0h75V_eUlBPvs9fPvXL-OQ' },
    { pagina: 85, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1sow1Nn_j2e9SnThbB7gVhMuw8uIVZ5l5' },
    { pagina: 86, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1p1Jh5Z7xYnhGueoIeq8Zfd0Q0O9lI0ek' },
    { pagina: 87, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1zz6opNCHVm_AJumq5YQmjeViYUOKVdPa' },
    { pagina: 88, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1Ndv0dapDHqEhk6Za2_HB7rKQ7-dsrphl' },
    { pagina: 89, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1HYNT88V8idxUw_k-J3IxhqzJYmnHk0Wc' },
    { pagina: 90, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1uENJ-qpaKEqTQ-65xWBiW0pEBuC-bZmQ' },
    { pagina: 91, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=12M5lAWgQ94FOzzA74UvR3B7vUAE9UBOO' },
    { pagina: 92, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1ZXVbnAJI_rKhmdch05illzrOVsnioJjR' },
    { pagina: 93, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=16lMMWoZVyz60emEpHzd615euZ2WN16Eu' },
    { pagina: 94, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1_9p77yBmh-99cUtHZ9iT4v7ktayMqgqB' },
    { pagina: 95, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1YkFnSEwaILN6ixr2l0JANsejEKIzhtAZ' },
    { pagina: 96, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1e2bv-8q05Bt_Bc_atHX2if0-75-SJvUU' },
    { pagina: 97, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1tRbrxjUEryovsZnszm3CICzRv_RZrsTg' },
    { pagina: 98, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1QfvCUNd-bLtddfaJIJSpiOadsL8klK75' },
    { pagina: 99, prompt1: 0, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1YZmRIW3Lt8Z3DvkapPxzEDM5ulStpyOP' },
    { pagina: 100, prompt1: 1, prompt2: 0, link: 'https://drive.google.com/uc?export=view&id=1NsJYCyTzTxS4M_sgebFNt-bVZGBEaPBr' }
  ];

  // Calcular total de prompts exitosos
  const prompt1ExitosoTotal = 41;
  const prompt2ExitosoTotal = 35;
  
  // Porcentajes de éxito
  const prompt1Porcentaje = Math.round((prompt1ExitosoTotal / 100) * 100);
  const prompt2Porcentaje = Math.round((prompt2ExitosoTotal / 100) * 100);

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

  // Estado para los filtros de la tabla
  const [filtros, setFiltros] = useState({
    soloExitososPrompt1: false,
    soloExitososPrompt2: false,
    soloExitosos: false
  });
  
  // Estado para el menú de filtros
  const [anchorElFiltros, setAnchorElFiltros] = useState(null);
  const openFiltros = Boolean(anchorElFiltros);

  // Función para filtrar datos según los filtros activos
  const datosFiltrados = React.useMemo(() => {
    let datos = [...datosComparativaPrompts];
    
    if (filtros.soloExitososPrompt1) {
      datos = datos.filter(item => item.prompt1 === 1);
    }
    
    if (filtros.soloExitososPrompt2) {
      datos = datos.filter(item => item.prompt2 === 1);
    }
    
    if (filtros.soloExitosos) {
      datos = datos.filter(item => item.prompt1 === 1 || item.prompt2 === 1);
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
        Análisis y Planificación de Entrenamiento para OCR
      </Typography>

      {/* Sección de Resumen de Resultados Anteriores */}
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
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CompareIcon />
            <Typography variant="h6">Resultados Previos de Efectividad OCR</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Para recapitular, estos fueron los resultados de efectividad de transcripción de las pruebas anteriores
            con ambos modelos de reconocimiento óptico de caracteres aplicados al proyecto BARPE:
          </Typography>

          <Box sx={{ 
            bgcolor: '#f0f9ff', 
            borderLeft: '4px solid #3b82f6',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#1e40af' }}>
                    Mistral OCR (mistral-ocr-2503-completion)
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', my: 2 }}>
                    <CircularProgress variant="determinate" value={mistralPercentage} size={120} thickness={5} sx={{ color: '#3b82f6' }} />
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
                        {mistralPercentage}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body1">
                    {mistralSuccessCount} de 100 páginas procesadas correctamente
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#047857' }}>
                    Gemini Flash 1.5
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', my: 2 }}>
                    <CircularProgress variant="determinate" value={geminiPercentage} size={120} thickness={5} sx={{ color: '#10b981' }} />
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
                      <Typography variant="h4" component="div" sx={{ color: '#10b981' }}>
                        {geminiPercentage}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body1">
                    {geminiSuccessCount} de 100 páginas procesadas correctamente
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Typography paragraph>
            La principal observación de estos resultados fue que aquellas páginas con imagen central
            son las que no presentan muchos casos exitosos en ambos modelos.
          </Typography>
        </Box>
      </Paper>

      {/* Sección de Análisis de Imágenes Centrales */}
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
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ImageIcon />
            <Typography variant="h6">Análisis de Páginas con Imagen Central</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Por ende, se contabilizaron las páginas con y sin imagen central, con la siguiente distribución de resultados:
          </Typography>

          <TableContainer component={Paper} elevation={2} sx={{ mb: 3, borderRadius: 2, overflow: 'hidden' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f3f4f6' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Modelo</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Con Imagen Central</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Sin Imagen Central</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {datosImagenCentral.map((row, index) => (
                  <TableRow key={index} sx={{ '&:nth-of-type(odd)': { bgcolor: 'rgba(0, 0, 0, 0.02)' } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {row.modelo === 'Gemini' ? (
                          <ApiIcon sx={{ color: '#10b981', mr: 1, fontSize: 20 }} />
                        ) : (
                          <PsychologyIcon sx={{ color: '#3b82f6', mr: 1, fontSize: 20 }} />
                        )}
                        {row.modelo}
                      </Box>
                    </TableCell>
                    <TableCell>{row.conImagen}</TableCell>
                    <TableCell>{row.sinImagen}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ 
            bgcolor: '#f0f7ff', 
            borderLeft: '4px solid #7E57C2',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Hallazgos Clave
            </Typography>
            <Typography paragraph sx={{ mt: 1 }}>
              • Gemini presenta mejor rendimiento en páginas con imagen central (7/31) frente a Mistral (2/31).
            </Typography>
            <Typography paragraph>
              • Ambos modelos tienen comportamiento similar en páginas sin imagen central: Mistral (61/69) y Gemini (58/69).
            </Typography>
            <Typography paragraph>
              • La presencia de imágenes centrales reduce significativamente la efectividad de reconocimiento en ambos modelos.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Planificación de Entrenamiento */}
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
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SchoolIcon />
            <Typography variant="h6">Planificación de Entrenamiento</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Con estos datos se empezó a planificar un entrenamiento específico para mejorar el rendimiento
            de los modelos OCR, tomando en cuenta mejores prácticas para el proceso.
          </Typography>

          <Box sx={{ 
            bgcolor: '#e6fff9', 
            borderLeft: '4px solid #26A69A',
            p: 2,
            borderRadius: '0 8px 8px 0',
            mb: 3
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Recopilación de Datos
            </Typography>
            <Typography paragraph>
              El conjunto de datos debe ser diverso y equilibrado. Actualmente el entrenamiento cuenta con:
            </Typography>
            
            <TableContainer component={Paper} elevation={1} sx={{ mb: 2, borderRadius: 2, overflow: 'hidden' }}>
              <Table size="small">
                <TableBody>
                  {datosTiposPaginas.map((row, index) => (
                    <TableRow key={index} sx={{ '&:nth-of-type(odd)': { bgcolor: 'rgba(0, 0, 0, 0.02)' } }}>
                      <TableCell>{row.tipo}</TableCell>
                      <TableCell align="right">{row.cantidad}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Typography paragraph>
            De la misma manera, primero se hicieron pruebas con prompts específicamente diseñados para mejorar
            la clasificación y reconocimiento de la estructura de las páginas.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Button
                variant="contained"
                color="primary"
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
                Ver Prompt 1
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Button
                variant="contained"
                color="primary"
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
                Ver Prompt 2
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
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <BarChartIcon />
            <Typography variant="h6">Resultados Comparativos de Prompts</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            A continuación se presentan los resultados de efectividad de los dos prompts diseñados para la clasificación
            de estructuras de páginas. Cada valor indica si el prompt fue capaz de identificar correctamente la estructura (1)
            o falló en la identificación (0).
          </Typography>

          <Box sx={{ 
            bgcolor: '#fff8e1', 
            borderLeft: '4px solid #F57C00',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#4070F4' }}>
                    Prompt 1
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', my: 2 }}>
                    <CircularProgress variant="determinate" value={prompt1Porcentaje} size={120} thickness={5} sx={{ color: '#4070F4' }} />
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
                      <Typography variant="h4" component="div" sx={{ color: '#4070F4' }}>
                        {prompt1Porcentaje}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body1">
                    {prompt1ExitosoTotal} de 100 páginas identificadas correctamente
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#26A69A' }}>
                    Prompt 2
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', my: 2 }}>
                    <CircularProgress variant="determinate" value={prompt2Porcentaje} size={120} thickness={5} sx={{ color: '#26A69A' }} />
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
                        {prompt2Porcentaje}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body1">
                    {prompt2ExitosoTotal} de 100 páginas identificadas correctamente
                  </Typography>
                </Box>
              </Grid>
            </Grid>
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
              • El Prompt 1 mostró una efectividad ligeramente superior ({prompt1Porcentaje}%) en comparación con el Prompt 2 ({prompt2Porcentaje}%).
            </Typography>
            <Typography paragraph>
              • El Prompt 1 parece ser más efectivo para identificar páginas con estructuras complejas.
            </Typography>
            <Typography paragraph>
              • El Prompt 2, aunque con menor efectividad general, muestra mejor rendimiento en algunos casos específicos
              donde el Prompt 1 falló.
            </Typography>
            <Typography paragraph>
              • En los resultados del primer prompt se presentó que la gran parte de las páginas las cataloga como "página con imagen central y con columnas", siendo 56/100 páginas catalogadas así, las demás fueron catalogadas como "Página con dos columnas e imágenes".
            </Typography>
            <Typography paragraph>
              • El segundo prompt catalogó 69/100 como "Página con imagen en medio o al centro y en dos columnas" y 26/100 como "Página con dos columnas e imágenes".
            </Typography>
            <Typography>
              • Se recomienda una combinación de ambos enfoques para el entrenamiento final del modelo.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Modal para el Prompt 1 */}
      <Modal
        open={openPrompt1Modal}
        onClose={() => setOpenPrompt1Modal(false)}
        aria-labelledby="modal-prompt1"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-prompt1">
              Prompt 1 - Clasificación de Estructura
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
              Eres un analista experto en diseño editorial y maquetación de libros.
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Contexto:
            </Typography>
            <Typography paragraph>
              Tu tarea es identificar la estructura visual predominante en la siguiente página de un libro. 
              Debes analizar la disposición de los elementos textuales y gráficos para determinar su diseño.
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Objetivo:
            </Typography>
            <Typography paragraph>
              Describe la estructura de la página en una única frase, eligiendo la opción más adecuada de entre las siguientes: 
              página con dos columnas, página con tres columnas, página con dos columnas e imágenes, página con tres columnas e imágenes, 
              página con imagen central y en columnas, página estándar.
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
              Prompt 2 - Clasificación de Estructura Extendida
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
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Rol:
            </Typography>
            <Typography paragraph>
              Eres un analista experto en diseño editorial y maquetación de libros.
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Contexto:
            </Typography>
            <Typography paragraph>
              Tu tarea es identificar la estructura visual predominante en la siguiente página de un libro. 
              Debes analizar la disposición de los elementos textuales y gráficos para determinar su diseño.
            </Typography>
            
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Objetivo:
            </Typography>
            <Typography paragraph>
              Describe la estructura de la página en una única frase, eligiendo la opción más adecuada de entre las siguientes: 
              página con dos columnas, página con tres columnas, página con columnas combinadas, página con dos columnas e imágenes, 
              página con tres columnas e imágenes, página con imagen en medio o al centro y en dos columnas, página estándar, 
              página estándar con imagen(es), página solo con imagen.
            </Typography>
          </Box>
        </Box>
      </Modal>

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
            {/* Controles de filtro con icono */}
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
                    color: darkMode === 1 ? '#6E8EF7' : '#4070F4',
                    '&:hover': {
                      bgcolor: darkMode === 1 ? 'rgba(110, 142, 247, 0.1)' : 'rgba(64, 112, 244, 0.04)'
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
                            color: darkMode === 1 ? '#6E8EF7' : '#4070F4', 
                            '&.Mui-checked': { 
                              color: darkMode === 1 ? '#6E8EF7' : '#4070F4' 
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
                    bgcolor: darkMode === 1 ? '#333' : '#f5f5f5'
                  }}>
                    <TableCell sx={{ 
                      fontWeight: 'bold',
                      color: darkMode === 1 ? 'white' : 'inherit',
                      borderBottom: darkMode === 1 ? '1px solid #555' : '1px solid rgba(224, 224, 224, 1)'
                    }}>
                      Página
                    </TableCell>
                    <TableCell sx={{ 
                      fontWeight: 'bold',
                      color: darkMode === 1 ? 'white' : 'inherit',
                      borderBottom: darkMode === 1 ? '1px solid #555' : '1px solid rgba(224, 224, 224, 1)'
                    }}>
                      Prompt 1
                    </TableCell>
                    <TableCell sx={{ 
                      fontWeight: 'bold',
                      color: darkMode === 1 ? 'white' : 'inherit',
                      borderBottom: darkMode === 1 ? '1px solid #555' : '1px solid rgba(224, 224, 224, 1)'
                    }}>
                      Prompt 2
                    </TableCell>
                    <TableCell sx={{ 
                      fontWeight: 'bold',
                      color: darkMode === 1 ? 'white' : 'inherit',
                      borderBottom: darkMode === 1 ? '1px solid #555' : '1px solid rgba(224, 224, 224, 1)'
                    }}>
                      Vista Previa
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {datosFiltrados.map((row) => (
                    <TableRow 
                      key={row.pagina} 
                      sx={{ 
                        '&:nth-of-type(odd)': { 
                          bgcolor: darkMode === 1 ? '#333' : 'rgba(0, 0, 0, 0.03)' 
                        },
                        '&:hover': {
                          bgcolor: darkMode === 1 ? '#444' : 'rgba(0, 0, 0, 0.04)'
                        }
                      }}
                    >
                      <TableCell sx={{ 
                        color: darkMode === 1 ? 'white' : 'inherit',
                        borderBottom: darkMode === 1 ? '1px solid #555' : '1px solid rgba(224, 224, 224, 1)'
                      }}>
                        {row.pagina}
                      </TableCell>
                      <TableCell sx={{ 
                        borderBottom: darkMode === 1 ? '1px solid #555' : '1px solid rgba(224, 224, 224, 1)'
                      }}>
                        {row.prompt1 === 1 ? (
                          <Box sx={{ 
                            color: darkMode === 1 ? '#4ade80' : 'success.main', 
                            display: 'flex', 
                            alignItems: 'center' 
                          }}>
                            <CloudDoneIcon fontSize="small" sx={{ mr: 0.5 }} />
                            Correcto
                          </Box>
                        ) : (
                          <Box sx={{ 
                            color: darkMode === 1 ? '#f87171' : 'error.main' 
                          }}>
                            Error
                          </Box>
                        )}
                      </TableCell>
                      <TableCell sx={{ 
                        borderBottom: darkMode === 1 ? '1px solid #555' : '1px solid rgba(224, 224, 224, 1)'
                      }}>
                        {row.prompt2 === 1 ? (
                          <Box sx={{ 
                            color: darkMode === 1 ? '#4ade80' : 'success.main', 
                            display: 'flex', 
                            alignItems: 'center' 
                          }}>
                            <CloudDoneIcon fontSize="small" sx={{ mr: 0.5 }} />
                            Correcto
                          </Box>
                        ) : (
                          <Box sx={{ 
                            color: darkMode === 1 ? '#f87171' : 'error.main' 
                          }}>
                            Error
                          </Box>
                        )}
                      </TableCell>
                      <TableCell sx={{ 
                        borderBottom: darkMode === 1 ? '1px solid #555' : '1px solid rgba(224, 224, 224, 1)'
                      }}>
                        <Button
                          variant="text"
                          size="small"
                          startIcon={<ZoomInIcon />}
                          onClick={() => setVisualizadorImagen({ open: true, url: row.link, pagina: row.pagina })}
                          sx={{ 
                            textTransform: 'none',
                            fontWeight: 'medium',
                            p: 0,
                            minWidth: 'auto',
                            color: darkMode === 1 ? '#60a5fa' : 'primary.main',
                            '&:hover': {
                              background: 'transparent',
                              textDecoration: 'underline',
                              color: darkMode === 1 ? '#93c5fd' : 'primary.dark'
                            }
                          }}
                        >
                          Ver imagen
                        </Button>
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
                Resultado final: Prompt 1 ({prompt1ExitosoTotal}/100) - Prompt 2 ({prompt2ExitosoTotal}/100)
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
                  sx={{ mb: 2 }}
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
    </Box>
  );
};

export default Reporte03ABR25;
