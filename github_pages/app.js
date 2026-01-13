// Grupo Jet - Credit Analyzer
// Cloudflare Pages Optimized Version

let creditorsData = [];
let chartInstance = null;

// DOM Elements
const fileInput = document.getElementById('fileInput');
const uploadArea = document.getElementById('uploadArea');
const dashboardSection = document.getElementById('dashboardSection');
const creditorsSection = document.getElementById('creditorsSection');
const searchCreditor = document.getElementById('searchCreditor');
const downloadTemplate = document.getElementById('downloadTemplate');

// Initialize
document.addEventListener('DOMContentLoaded', init);

function init() {
    setupEventListeners();
    console.log('Grupo Jet Credit Analyzer initialized on Cloudflare Pages');
}

function setupEventListeners() {
    uploadArea.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileUpload);
    downloadTemplate.addEventListener('click', downloadTemplateFn);
    if (searchCreditor) {
        searchCreditor.addEventListener('input', debounce(filterCreditors, 300));
    }
    
    // Drag and Drop
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
}

function handleDragOver(e) {
    e.preventDefault();
    uploadArea.style.background = 'linear-gradient(135deg, #ffd4bf 0%, #ffb89d 100%)';
}

function handleDragLeave() {
    uploadArea.style.background = 'linear-gradient(135deg, #fff5f0 0%, #ffe8dc 100%)';
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.style.background = 'linear-gradient(135deg, #fff5f0 0%, #ffe8dc 100%)';
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        fileInput.files = files;
        handleFileUpload({ target: { files: files } });
    }
}

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Download Template
function downloadTemplateFn() {
    const templateData = [
        ['Nome do Credor', 'Valor em Atraso (R$)', 'Valor a Vencer (R$)', 'Prazo Médio (dias)', 'Taxa de Juros (%)'],
        ['Fornecedor ABC Ltda', '85000', '45000', '90', '2.5'],
        ['Distribuidora XYZ S.A.', '45000', '30000', '60', '2.0'],
        ['Indústria Tech Solutions', '120000', '80000', '120', '3.0'],
        ['Serviços Comerciais Brasil', '35000', '25000', '45', '2.2'],
        ['Atacado Premium', '95000', '60000', '75', '2.8']
    ];

    try {
        const ws = XLSX.utils.aoa_to_sheet(templateData);
        
        // Auto-width columns
        const wscols = [
            { wch: 30 },
            { wch: 20 },
            { wch: 20 },
            { wch: 18 },
            { wch: 18 }
        ];
        ws['!cols'] = wscols;
        
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Credores');
        XLSX.writeFile(wb, 'template_credores_grupojet.xlsx');
    } catch (error) {
        console.error('Erro ao gerar template:', error);
        alert('Erro ao gerar template. Tente novamente.');
    }
}

// File Upload Handler
function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
            
            processSpreadsheetData(jsonData);
        } catch (error) {
            console.error('Erro ao processar arquivo:', error);
            alert('Erro ao processar arquivo. Verifique se o formato está correto.');
        }
    };
    reader.onerror = function() {
        alert('Erro ao ler arquivo. Tente novamente.');
    };
    reader.readAsArrayBuffer(file);
}

// Process Spreadsheet Data
function processSpreadsheetData(data) {
    creditorsData = [];
    
    if (!data || data.length < 2) {
        alert('Planilha vazia ou sem dados válidos.');
        return;
    }
    
    for (let i = 1; i < data.length; i++) {
        const row = data[i];
        if (!row || row.length < 4) continue;
        
        const creditor = {
            id: i,
            name: String(row[0] || `Credor ${i}`).trim(),
            overdue: parseFloat(row[1]) || 0,
            due: parseFloat(row[2]) || 0,
            avgTerm: parseInt(row[3]) || 60,
            interestRate: parseFloat(row[4]) || 2.5
        };
        
        if (creditor.overdue === 0 && creditor.due === 0) continue;
        
        creditor.total = creditor.overdue + creditor.due;
        creditor.status = getCreditorStatus(creditor);
        creditor.proposal = calculateIdealPaymentPlan(creditor);
        
        creditorsData.push(creditor);
    }
    
    if (creditorsData.length === 0) {
        alert('Nenhum dado válido encontrado na planilha.');
        return;
    }
    
    renderDashboard();
    renderCreditorsList();
    
    // Smooth scroll and show sections
    dashboardSection.style.display = 'block';
    creditorsSection.style.display = 'block';
    
    setTimeout(() => {
        dashboardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// Get Creditor Status
function getCreditorStatus(creditor) {
    if (creditor.total === 0) return 'good';
    const overdueRatio = creditor.overdue / creditor.total;
    if (overdueRatio > 0.7) return 'critical';
    if (overdueRatio > 0.4) return 'warning';
    return 'good';
}

// Calculate Ideal Payment Plan
function calculateIdealPaymentPlan(creditor) {
    const { overdue, due, total, interestRate } = creditor;
    
    const overdueRatio = total > 0 ? overdue / total : 0;
    const riskLevel = overdueRatio > 0.7 ? 'Alto' : overdueRatio > 0.4 ? 'Médio' : 'Baixo';
    
    let discountRate = 0;
    if (overdueRatio > 0.7) discountRate = 0.15;
    else if (overdueRatio > 0.4) discountRate = 0.10;
    else discountRate = 0.05;
    
    const overdueWithDiscount = overdue * (1 - discountRate);
    const totalNegotiated = overdueWithDiscount + due;
    
    let installments = 6;
    if (total >= 30000 && total < 100000) installments = 12;
    else if (total >= 100000) installments = 18;
    
    const downPayment = totalNegotiated * 0.20;
    const remainingAmount = totalNegotiated - downPayment;
    
    const monthlyRate = interestRate / 100;
    const installmentValue = remainingAmount > 0 ? 
        remainingAmount * (monthlyRate * Math.pow(1 + monthlyRate, installments)) / 
        (Math.pow(1 + monthlyRate, installments) - 1) : 0;
    
    const savings = overdue - overdueWithDiscount;
    
    return {
        riskLevel,
        originalOverdue: overdue,
        originalDue: due,
        originalTotal: total,
        discountRate: discountRate * 100,
        discountAmount: savings,
        negotiatedTotal: totalNegotiated,
        downPayment,
        installments,
        installmentValue,
        totalWithInterest: downPayment + (installmentValue * installments),
        interestRate,
        recommendation: getRecommendation(overdueRatio)
    };
}

function getRecommendation(overdueRatio) {
    if (overdueRatio > 0.7) {
        return 'Situação crítica. Recomendamos negociação imediata com desconto agressivo e parcelamento estendido para preservar o relacionamento comercial.';
    } else if (overdueRatio > 0.4) {
        return 'Situação de alerta. Negociação preventiva recomendada para evitar agravamento. Proposta balanceada entre desconto e prazo.';
    } else {
        return 'Situação controlada. Proposta visa manter bom relacionamento e incentivar pagamento antecipado com desconto moderado.';
    }
}

// Render Dashboard
function renderDashboard() {
    const totalCreditors = creditorsData.length;
    const totalOverdue = creditorsData.reduce((sum, c) => sum + c.overdue, 0);
    const totalDue = creditorsData.reduce((sum, c) => sum + c.due, 0);
    const totalAmount = totalOverdue + totalDue;
    
    document.getElementById('totalCreditors').textContent = totalCreditors;
    document.getElementById('totalOverdue').textContent = formatCurrency(totalOverdue);
    document.getElementById('totalDue').textContent = formatCurrency(totalDue);
    document.getElementById('totalAmount').textContent = formatCurrency(totalAmount);
    
    renderChart();
}

// Render Chart
function renderChart() {
    const ctx = document.getElementById('overviewChart');
    if (!ctx) return;
    
    if (chartInstance) {
        chartInstance.destroy();
    }
    
    const labels = creditorsData.map(c => c.name);
    const overdueData = creditorsData.map(c => c.overdue);
    const dueData = creditorsData.map(c => c.due);
    
    chartInstance = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Valor em Atraso',
                    data: overdueData,
                    backgroundColor: '#F16D29',
                    borderColor: '#d65820',
                    borderWidth: 2,
                    borderRadius: 5
                },
                {
                    label: 'Valor a Vencer',
                    data: dueData,
                    backgroundColor: '#4D4D4D',
                    borderColor: '#333',
                    borderWidth: 2,
                    borderRadius: 5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: { size: 14, weight: 'bold' },
                        padding: 20,
                        usePointStyle: true
                    }
                },
                title: {
                    display: true,
                    text: 'Visão Geral por Credor',
                    font: { size: 18, weight: 'bold' },
                    color: '#4D4D4D',
                    padding: 20
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + value.toLocaleString('pt-BR');
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Render Creditors List
function renderCreditorsList(filteredData = null) {
    const data = filteredData || creditorsData;
    const container = document.getElementById('creditorsList');
    
    if (!container) return;
    
    if (data.length === 0) {
        container.innerHTML = '<p class="text-center text-muted py-4">Nenhum credor encontrado.</p>';
        return;
    }
    
    container.innerHTML = data.map(creditor => `
        <div class="creditor-card">
            <div class="d-flex justify-content-between align-items-start mb-3 flex-wrap gap-2">
                <h5 class="creditor-name mb-0">${escapeHtml(creditor.name)}</h5>
                <span class="status-badge status-${creditor.status}">
                    ${creditor.status === 'critical' ? '🔴 Crítico' : 
                      creditor.status === 'warning' ? '🟡 Alerta' : '🟢 Normal'}
                </span>
            </div>
            
            <div class="row g-3 mb-3">
                <div class="col-6 col-md-3">
                    <small class="text-muted d-block">Em Atraso</small>
                    <div class="fw-bold text-danger">${formatCurrency(creditor.overdue)}</div>
                </div>
                <div class="col-6 col-md-3">
                    <small class="text-muted d-block">A Vencer</small>
                    <div class="fw-bold text-warning">${formatCurrency(creditor.due)}</div>
                </div>
                <div class="col-6 col-md-3">
                    <small class="text-muted d-block">Total</small>
                    <div class="fw-bold">${formatCurrency(creditor.total)}</div>
                </div>
                <div class="col-6 col-md-3">
                    <small class="text-muted d-block">Prazo Médio</small>
                    <div class="fw-bold">${creditor.avgTerm} dias</div>
                </div>
            </div>
            
            <button class="btn btn-jet-primary w-100" onclick="showProposal(${creditor.id})">
                📄 Ver Proposta de Negociação
            </button>
        </div>
    `).join('');
}

// Filter Creditors
function filterCreditors(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    const filtered = creditorsData.filter(c => 
        c.name.toLowerCase().includes(searchTerm)
    );
    renderCreditorsList(filtered);
}

// Show Proposal
function showProposal(creditorId) {
    const creditor = creditorsData.find(c => c.id === creditorId);
    if (!creditor) return;
    
    const proposal = creditor.proposal;
    const today = new Date().toLocaleDateString('pt-BR');
    
    const proposalHTML = `
        <div class="proposal-header">
            <img src="https://www.genspark.ai/api/files/s/XNJwfkJK" alt="Grupo Jet" style="max-width: 200px; margin-bottom: 15px;">
            <h2 style="color: #F16D29;">Proposta de Negociação</h2>
            <p class="text-muted">Data: ${today}</p>
        </div>
        
        <div class="proposal-section">
            <h5>📊 Informações do Credor</h5>
            <div class="bg-light p-3 rounded">
                <div class="info-row">
                    <span class="fw-bold">Nome:</span>
                    <span>${escapeHtml(creditor.name)}</span>
                </div>
                <div class="info-row">
                    <span class="fw-bold">Nível de Risco:</span>
                    <span class="fw-bold" style="color: ${proposal.riskLevel === 'Alto' ? '#c62828' : proposal.riskLevel === 'Médio' ? '#ef6c00' : '#2e7d32'}">
                        ${proposal.riskLevel}
                    </span>
                </div>
            </div>
        </div>
        
        <div class="proposal-section">
            <h5>💰 Análise Financeira</h5>
            <div class="bg-light p-3 rounded">
                <div class="info-row">
                    <span>Valor Original em Atraso:</span>
                    <span>${formatCurrency(proposal.originalOverdue)}</span>
                </div>
                <div class="info-row">
                    <span>Valor a Vencer:</span>
                    <span>${formatCurrency(proposal.originalDue)}</span>
                </div>
                <div class="info-row">
                    <span>Total Original:</span>
                    <span>${formatCurrency(proposal.originalTotal)}</span>
                </div>
                <div class="info-row bg-success bg-opacity-10 p-3 rounded mt-2">
                    <span class="fw-bold">💚 Desconto Proposto:</span>
                    <span class="fw-bold text-success">
                        ${proposal.discountRate.toFixed(1)}% (${formatCurrency(proposal.discountAmount)})
                    </span>
                </div>
                <div class="info-row mt-2">
                    <span class="fw-bold">Total Negociado:</span>
                    <span class="fw-bold" style="color: #F16D29; font-size: 1.1em;">${formatCurrency(proposal.negotiatedTotal)}</span>
                </div>
            </div>
        </div>
        
        <div class="proposal-section">
            <h5>📋 Plano de Pagamento</h5>
            <div class="payment-plan">
                <div class="plan-item plan-highlight">
                    <span>💵 Entrada (20%)</span>
                    <span>${formatCurrency(proposal.downPayment)}</span>
                </div>
                <div class="plan-item">
                    <span>📅 Número de Parcelas</span>
                    <span>${proposal.installments}x</span>
                </div>
                <div class="plan-item">
                    <span>💳 Valor da Parcela</span>
                    <span>${formatCurrency(proposal.installmentValue)}</span>
                </div>
                <div class="plan-item">
                    <span>📈 Taxa de Juros</span>
                    <span>${proposal.interestRate}% a.m.</span>
                </div>
                <div class="plan-item border-top border-2 pt-3 mt-2" style="border-color: #F16D29 !important;">
                    <span class="fw-bold">Total a Pagar</span>
                    <span class="fw-bold" style="color: #F16D29; font-size: 1.2em;">${formatCurrency(proposal.totalWithInterest)}</span>
                </div>
            </div>
        </div>
        
        <div class="proposal-section">
            <h5>💡 Recomendação</h5>
            <div class="bg-light p-3 rounded">
                <p class="mb-0" style="line-height: 1.8;">${escapeHtml(proposal.recommendation)}</p>
            </div>
        </div>
        
        <div class="proposal-section">
            <h5>✅ Benefícios da Proposta</h5>
            <div class="bg-light p-3 rounded">
                <ul class="list-unstyled mb-0">
                    <li class="py-2 border-bottom">✓ Economia imediata de ${formatCurrency(proposal.discountAmount)} em descontos</li>
                    <li class="py-2 border-bottom">✓ Parcelamento em ${proposal.installments}x para melhor fluxo de caixa</li>
                    <li class="py-2 border-bottom">✓ Taxa de juros competitiva de ${proposal.interestRate}% ao mês</li>
                    <li class="py-2">✓ Regularização do relacionamento comercial</li>
                </ul>
            </div>
        </div>
        
        <div class="text-center mt-4">
            <button class="btn btn-jet-primary btn-lg" onclick="downloadProposalPDF(${creditorId})">
                📥 Baixar Proposta em PDF
            </button>
        </div>
    `;
    
    document.getElementById('proposalContent').innerHTML = proposalHTML;
    const modal = new bootstrap.Modal(document.getElementById('proposalModal'));
    modal.show();
}

// Download PDF
function downloadProposalPDF(creditorId) {
    const creditor = creditorsData.find(c => c.id === creditorId);
    if (!creditor) return;
    
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        const proposal = creditor.proposal;
        const today = new Date().toLocaleDateString('pt-BR');
        
        // Header
        doc.setFontSize(22);
        doc.setTextColor(241, 109, 41);
        doc.text('GRUPO JET', 105, 20, { align: 'center' });
        
        doc.setFontSize(16);
        doc.setTextColor(77, 77, 77);
        doc.text('Proposta de Negociação', 105, 30, { align: 'center' });
        
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`Data: ${today}`, 105, 38, { align: 'center' });
        
        // Line
        doc.setDrawColor(241, 109, 41);
        doc.setLineWidth(0.5);
        doc.line(20, 42, 190, 42);
        
        let y = 52;
        
        // Creditor Info
        doc.setFontSize(14);
        doc.setTextColor(241, 109, 41);
        doc.text('Informações do Credor', 20, y);
        y += 8;
        
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.text(`Nome: ${creditor.name}`, 20, y);
        y += 6;
        doc.text(`Nível de Risco: ${proposal.riskLevel}`, 20, y);
        y += 12;
        
        // Financial Analysis
        doc.setFontSize(14);
        doc.setTextColor(241, 109, 41);
        doc.text('Análise Financeira', 20, y);
        y += 8;
        
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.text(`Valor Original em Atraso: ${formatCurrency(proposal.originalOverdue)}`, 20, y);
        y += 6;
        doc.text(`Valor a Vencer: ${formatCurrency(proposal.originalDue)}`, 20, y);
        y += 6;
        doc.text(`Total Original: ${formatCurrency(proposal.originalTotal)}`, 20, y);
        y += 8;
        
        doc.setTextColor(46, 125, 50);
        doc.text(`Desconto Proposto: ${proposal.discountRate.toFixed(1)}% (${formatCurrency(proposal.discountAmount)})`, 20, y);
        y += 8;
        
        doc.setTextColor(241, 109, 41);
        doc.setFontSize(12);
        doc.text(`Total Negociado: ${formatCurrency(proposal.negotiatedTotal)}`, 20, y);
        y += 14;
        
        // Payment Plan
        doc.setFontSize(14);
        doc.text('Plano de Pagamento', 20, y);
        y += 8;
        
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.text(`Entrada (20%): ${formatCurrency(proposal.downPayment)}`, 20, y);
        y += 6;
        doc.text(`Número de Parcelas: ${proposal.installments}x`, 20, y);
        y += 6;
        doc.text(`Valor da Parcela: ${formatCurrency(proposal.installmentValue)}`, 20, y);
        y += 6;
        doc.text(`Taxa de Juros: ${proposal.interestRate}% ao mês`, 20, y);
        y += 10;
        
        doc.setFontSize(12);
        doc.setTextColor(241, 109, 41);
        doc.text(`Total a Pagar: ${formatCurrency(proposal.totalWithInterest)}`, 20, y);
        y += 14;
        
        // Recommendation
        if (y > 240) {
            doc.addPage();
            y = 20;
        }
        
        doc.setFontSize(14);
        doc.text('Recomendação', 20, y);
        y += 8;
        
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        const splitText = doc.splitTextToSize(proposal.recommendation, 170);
        doc.text(splitText, 20, y);
        y += (splitText.length * 5) + 12;
        
        // Benefits
        if (y > 235) {
            doc.addPage();
            y = 20;
        }
        
        doc.setFontSize(14);
        doc.setTextColor(241, 109, 41);
        doc.text('Benefícios da Proposta', 20, y);
        y += 8;
        
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        const benefits = [
            `Economia de ${formatCurrency(proposal.discountAmount)}`,
            `Parcelamento em ${proposal.installments}x`,
            `Taxa de ${proposal.interestRate}% ao mês`,
            'Regularização comercial'
        ];
        
        benefits.forEach(benefit => {
            doc.text(`✓ ${benefit}`, 20, y);
            y += 6;
        });
        
        // Footer
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text('Proposta gerada pela Plataforma Grupo Jet - Hospedado no Cloudflare Pages', 105, 285, { align: 'center' });
        
        // Save
        const fileName = `Proposta_${creditor.name.replace(/[^a-zA-Z0-9]/g, '_')}_${today.replace(/\//g, '-')}.pdf`;
        doc.save(fileName);
    } catch (error) {
        console.error('Erro ao gerar PDF:', error);
        alert('Erro ao gerar PDF. Tente novamente.');
    }
}

// Format Currency
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Export for inline onclick
window.showProposal = showProposal;
window.downloadProposalPDF = downloadProposalPDF;