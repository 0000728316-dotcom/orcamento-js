
const nomeCliente = "Padaria Central";
const tipoProjeto = "E-COMMERCE";
const horasEstimadas = 40;
const valorHoraTecnica = 75.00;
const taxaInfraestrutura = 150.00;
const clienteParceiro = true;
const prazoUrgente = false;
const codigoPromocional = "100";


function calcularCustoBruto(horas, valorHora, taxaServidor) {
  if (taxaServidor === undefined) {
    taxaServidor = 120.00;
  }

  const custoMaoDeObra = horas * valorHora;
  const custoBrutoTotal = custoMaoDeObra + taxaServidor;

  return custoBrutoTotal;
}

const custoBruto = calcularCustoBruto(horasEstimadas, valorHoraTecnica, taxaInfraestrutura);

function classificarPorteProjeto(horas) {
  if (horas <= 20) {
    return "PORTE PEQUENO";
  } else if (horas >= 21 && horas <= 50) {
    return "PORTE MÉDIO";
  } else {
    return "PORTE GRANDE";
  }
}

const porteProjeto = classificarPorteProjeto(horasEstimadas);


function calcularDesconto(valorBruto, eParceiro, codigoCupom) {
  const codigoOficial = 100; 
  let percentualDesconto = 0;


  const cupomValido = codigoCupom === codigoOficial;

  if (eParceiro && cupomValido) {
    percentualDesconto = 0.15;
  } else if (eParceiro) {
    percentualDesconto = 0.10;
  } else {
    percentualDesconto = 0;
  }

  const valorDescontoCalculado = valorBruto * percentualDesconto;

  return valorDescontoCalculado;
}


const valorDesconto = calcularDesconto(custoBruto, clienteParceiro, codigoPromocional);


function calcularTaxaUrgencia(valorBruto, prazoUrgente) {
  let taxa = 0;

  if (prazoUrgente === true) {
    taxa = valorBruto * 0.20;
  } else {
    taxa = 0;
  }

  return taxa;
}


const adicionalUrgencia = calcularTaxaUrgencia(custoBruto, prazoUrgente);

const gerarRelatorioProposta = function (cliente, tipo, porte, bruto, desconto, urgencia, valorFinal) {
  console.log("==================================================");
  console.log("           PROPOSTA COMERCIAL  TECHSOLUTIONS");
  console.log("==================================================");
  console.log(`Cliente: ${cliente}`);
  console.log(`Serviço: ${tipo} | Classificação: ${porte}`);
  console.log("--------------------------------------------------");
  console.log(`Valor Bruto dos Serviços:    R$ ${bruto.toFixed(2)}`);
  console.log(`Desconto Comercial Aplicado: R$ ${desconto.toFixed(2)}`);
  console.log(`Taxa Adicional de Urgência:  R$ ${urgencia.toFixed(2)}`);
  console.log("--------------------------------------------------");
  console.log(`VALOR TOTAL DA PROPOSTA:     R$ ${valorFinal.toFixed(2)}`);
  console.log("==================================================");
};


const valorFinalProposta = custoBruto - valorDesconto + adicionalUrgencia;

gerarRelatorioProposta(
  nomeCliente,
  tipoProjeto,
  porteProjeto,
  custoBruto,
  valorDesconto,
  adicionalUrgencia,
  valorFinalProposta
);