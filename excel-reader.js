// Excel reader functionality
let uploadedData = null;

// File input handler
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('excelFile');
    const uploadBox = document.getElementById('uploadBox');
    const fileInfo = document.getElementById('fileInfo');
    const previewSection = document.getElementById('previewSection');
    const saveButton = document.getElementById('saveButton');
    const statusMessage = document.getElementById('statusMessage');
    
    // Click handler
    fileInput.addEventListener('change', handleFile);
    
    // Drag and drop handlers
    uploadBox.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadBox.classList.add('drag-over');
    });
    
    uploadBox.addEventListener('dragleave', () => {
        uploadBox.classList.remove('drag-over');
    });
    
    uploadBox.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadBox.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files.length > 0 && (files[0].name.endsWith('.xlsx') || files[0].name.endsWith('.xls'))) {
            fileInput.files = files;
            handleFile({ target: { files: files } });
        }
    });
    
    function handleFile(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        
        reader.onload = function(e) {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                
                // Get first sheet
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];
                
                // Convert to JSON
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
                
                // Process the data
                uploadedData = processExcelData(jsonData);
                
                if (uploadedData && Object.keys(uploadedData).length > 0) {
                    // Show file info
                    document.getElementById('fileName').textContent = file.name;
                    document.getElementById('questionCount').textContent = countQuestions(uploadedData);
                    fileInfo.classList.remove('hidden');
                    
                    // Show preview
                    showPreview(uploadedData);
                    previewSection.classList.remove('hidden');
                    
                    // Enable save button
                    saveButton.disabled = false;
                    
                    // Show success message
                    showStatus('Excel-bestand succesvol geladen!', 'success');
                } else {
                    showStatus('Geen geldige vragen gevonden in het Excel-bestand.', 'error');
                }
            } catch (error) {
                console.error('Error reading Excel file:', error);
                showStatus('Fout bij het lezen van het Excel-bestand: ' + error.message, 'error');
            }
        };
        
        reader.readAsArrayBuffer(file);
    }
});

function processExcelData(jsonData) {
    // Skip header row (first row)
    const rows = jsonData.slice(1);
    const quizData = {};
    
    rows.forEach((row, index) => {
        // Check if row has enough columns
        if (row.length < 7) {
            console.warn(`Rij ${index + 2} heeft niet genoeg kolommen. Overgeslagen.`);
            return;
        }
        
        const level = parseInt(row[0]); // Kolom A - Niveau
        const question = row[1]; // Kolom B - Vraag
        const answer1 = row[2]; // Kolom C - Antwoord 1
        const answer2 = row[3]; // Kolom D - Antwoord 2
        const answer3 = row[4]; // Kolom E - Antwoord 3
        const answer4 = row[5]; // Kolom F - Antwoord 4
        const correctAnswer = parseInt(row[6]); // Kolom G - Correct antwoord nummer
        
        // Validate data
        if (!level || level < 1 || level > 5) {
            console.warn(`Rij ${index + 2}: Ongeldig niveau (${level}). Moet tussen 1-5 zijn.`);
            return;
        }
        
        if (!question || !answer1 || !answer2 || !answer3 || !answer4) {
            console.warn(`Rij ${index + 2}: Ontbrekende vraag of antwoorden.`);
            return;
        }
        
        if (!correctAnswer || correctAnswer < 1 || correctAnswer > 4) {
            console.warn(`Rij ${index + 2}: Ongeldig correct antwoord nummer (${correctAnswer}). Moet tussen 1-4 zijn.`);
            return;
        }
        
        // Initialize level array if needed
        if (!quizData[level]) {
            quizData[level] = [];
        }
        
        // Create question object
        const questionObj = {
            question: question,
            answers: [
                { text: answer1, correct: correctAnswer === 1 },
                { text: answer2, correct: correctAnswer === 2 },
                { text: answer3, correct: correctAnswer === 3 },
                { text: answer4, correct: correctAnswer === 4 }
            ]
        };
        
        quizData[level].push(questionObj);
    });
    
    return quizData;
}

function countQuestions(data) {
    let count = 0;
    for (let level in data) {
        count += data[level].length;
    }
    return count;
}

function showPreview(data) {
    const previewContent = document.getElementById('previewContent');
    let html = '<div class="preview-grid">';
    
    for (let level = 1; level <= 5; level++) {
        if (data[level] && data[level].length > 0) {
            html += `<div class="preview-level">`;
            html += `<h4>Niveau ${level} (${data[level].length} vragen)</h4>`;
            html += `<ul>`;
            data[level].slice(0, 3).forEach(q => {
                html += `<li>${q.question.substring(0, 50)}${q.question.length > 50 ? '...' : ''}</li>`;
            });
            if (data[level].length > 3) {
                html += `<li><em>... en ${data[level].length - 3} meer</em></li>`;
            }
            html += `</ul></div>`;
        }
    }
    
    html += '</div>';
    previewContent.innerHTML = html;
}

function saveToLocalStorage() {
    if (!uploadedData) {
        showStatus('Geen data om op te slaan.', 'error');
        return;
    }
    
    try {
        // Save to localStorage
        localStorage.setItem('quizData', JSON.stringify(uploadedData));
        
        // Also update the global quizData if it exists
        if (typeof quizData !== 'undefined') {
            Object.assign(quizData, uploadedData);
        }
        
        showStatus('Data succesvol opgeslagen! De quiz gebruikt nu de nieuwe vragen.', 'success');
        
        // Reload quiz data in quiz.js if on quiz page
        if (typeof loadQuizData === 'function') {
            loadQuizData();
        }
    } catch (error) {
        console.error('Error saving data:', error);
        showStatus('Fout bij het opslaan: ' + error.message, 'error');
    }
}

function downloadTemplate() {
    // Create template data
    const templateData = [
        ['Niveau', 'Vraag', 'Antwoord 1', 'Antwoord 2', 'Antwoord 3', 'Antwoord 4', 'Correct Antwoord'],
        [1, 'Wat betekent het vaktaalwoord "kleur"?', 'De tint of toon van iets', 'De grootte van iets', 'De vorm van iets', 'De textuur van iets', 1],
        [1, 'Wat is "lijn" in vormgeving?', 'Een rechte of gebogen streep', 'Een vlak', 'Een punt', 'Een ruimte', 1],
        [2, 'Wat betekent "contrast"?', 'Het verschil tussen elementen', 'De overeenkomst tussen elementen', 'De kleur van elementen', 'De grootte van elementen', 1],
        [3, 'Hoe zou je "symmetrie" uitleggen in een gesprek?', 'Wanneer beide helften van een ontwerp gelijk zijn', 'Wanneer elementen willekeurig zijn geplaatst', 'Wanneer er veel kleuren worden gebruikt', 'Wanneer elementen verschillende groottes hebben', 1]
    ];
    
    // Create workbook
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(templateData);
    
    // Set column widths
    ws['!cols'] = [
        { wch: 8 },  // Niveau
        { wch: 50 }, // Vraag
        { wch: 30 }, // Antwoord 1
        { wch: 30 }, // Antwoord 2
        { wch: 30 }, // Antwoord 3
        { wch: 30 }, // Antwoord 4
        { wch: 18 }  // Correct Antwoord
    ];
    
    XLSX.utils.book_append_sheet(wb, ws, 'Quiz Vragen');
    XLSX.writeFile(wb, 'quiz-template.xlsx');
    
    showStatus('Template gedownload!', 'success');
}

function showStatus(message, type) {
    const statusMessage = document.getElementById('statusMessage');
    statusMessage.textContent = message;
    statusMessage.className = `status-message status-${type}`;
    statusMessage.classList.remove('hidden');
    
    setTimeout(() => {
        statusMessage.classList.add('hidden');
    }, 5000);
}






