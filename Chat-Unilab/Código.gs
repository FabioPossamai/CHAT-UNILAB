function myFunction() {
  
}
function doGet(e) {
  var page = e.parameter.page || "index"; // padrão é index
  if (page === "espera") {
    return HtmlService.createHtmlOutputFromFile("espera");
  } else if (page === "chat") {
    return HtmlService.createHtmlOutputFromFile("chat");
  } else if (page === "admin") {
    return HtmlService.createHtmlOutputFromFile("admin");
  } else {
    return HtmlService.createHtmlOutputFromFile("index");
  }
}
// Função para abrir chamado
function abrirChamado(nome, assunto) {
  var sheet = SpreadsheetApp.openById('1od9uZjMoH1WKD8ncysDt1YDTpYppqeSTkfyh-TuggOI').getSheetByName('Chamados');
  sheet.appendRow([new Date(), nome, assunto, 'Aberto']);
  var lastRow = sheet.getLastRow();
  return lastRow; // retorna o ID do chamado
}

// Listar chamados
function listarChamados() {
  var sheet = SpreadsheetApp.openById('1od9uZjMoH1WKD8ncysDt1YDTpYppqeSTkfyh-TuggOI').getSheetByName('Chamados');
  return sheet.getDataRange().getValues();
}

// Aceitar chamado
function aceitarChamado(linha) {
  var sheet = SpreadsheetApp.openById('1od9uZjMoH1WKD8ncysDt1YDTpYppqeSTkfyh-TuggOI').getSheetByName('Chamados');
  sheet.getRange(linha, 4).setValue('Em atendimento');
}

// Enviar mensagem no chat
function enviarMensagem(chamadoId, autor, mensagem) {
  var sheet = SpreadsheetApp.openById('1od9uZjMoH1WKD8ncysDt1YDTpYppqeSTkfyh-TuggOI').getSheetByName('Chat');
  sheet.appendRow([new Date(), chamadoId, autor, mensagem]);
}

// Listar mensagens do chat
function listarMensagens(chamadoId) {
  var sheet = SpreadsheetApp.openById('1od9uZjMoH1WKD8ncysDt1YDTpYppqeSTkfyh-TuggOI').getSheetByName('Chat');
  var dados = sheet.getDataRange().getValues();
  return dados.filter(r => r[1] == chamadoId);
}
// Verifica o status do chamado
function verificarStatus(chamadoId) {
  var sheet = SpreadsheetApp.openById('1od9uZjMoH1WKD8ncysDt1YDTpYppqeSTkfyh-TuggOI').getSheetByName('Chamados');
  var dados = sheet.getDataRange().getValues();

  for (var i = 1; i < dados.length; i++) {
    if (dados[i][4] == chamadoId) {
      return dados[i][3]; // retorna o status (Aberto, Em atendimento, Finalizado)
    }
  }

  return "Não encontrado";
}
function listarChamadosHTML() {
  var sheet = SpreadsheetApp.openById('1od9uZjMoH1WKD8ncysDt1YDTpYppqeSTkfyh-TuggOI').getSheetByName('Chamados');
  var dados = sheet.getDataRange().getValues();
  
  var html = "<table>";
  html += "<tr><th>Data</th><th>Nome</th><th>Assunto</th><th>Status</th><th>Ações</th></tr>";
  
  for (var i = 1; i < dados.length; i++) {
    var statusClass = dados[i][3] === "Aberto" ? "status-aberto" : 
                      (dados[i][3] === "Em atendimento" ? "status-atendimento" : "status-finalizado");
    html += "<tr>";
    html += "<td>" + dados[i][0] + "</td>";
    html += "<td>" + dados[i][1] + "</td>";
    html += "<td>" + dados[i][2] + "</td>";
    html += "<td class='" + statusClass + "'>" + dados[i][3] + "</td>";
    html += "<td>";
    html += "<button onclick='aceitar(" + (i+1) + ")'>Aceitar</button>";
    html += "<button class='btn-finalizar' onclick='finalizar(" + (i+1) + ")'>Finalizar</button>";
    html += "</td>";
    html += "</tr>";
  }
  
  html += "</table>";
  return html;
}

f// Conta quantos chamados estão na frente do atual
function contarFila(chamadoId) {
  var sheet = SpreadsheetApp.openById('SUA_PLANILHA_ID').getSheetByName('Chamados');
  var dados = sheet.getDataRange().getValues();

  // Localiza a linha do chamado atual
  var linhaAtual = -1;
  for (var i = 1; i < dados.length; i++) {
    if (dados[i][4] == chamadoId) { // supondo que a coluna 5 (índice 4) guarda o ID
      linhaAtual = i;
      break;
    }
  }

  if (linhaAtual === -1) return 0;

  // Conta quantos chamados "Aberto" estão antes dele
  var fila = 0;
  for (var j = 1; j < linhaAtual; j++) {
    if (dados[j][3] === "Aberto") { // coluna 4 (índice 3) é o status
      fila++;
    }
  }

  return fila;
}
function finalizarChamado(linha) {
  var sheet = SpreadsheetApp.openById('1od9uZjMoH1WKD8ncysDt1YDTpYppqeSTkfyh-TuggOI').getSheetByName('Chamados');
  sheet.getRange(linha, 4).setValue('Finalizado');
}