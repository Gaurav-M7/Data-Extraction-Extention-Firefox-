document.getElementById('extractBtn').addEventListener('click', async () => {
    const api = typeof browser !== 'undefined' ? browser : chrome;
    
    let [tab] = await api.tabs.query({ active: true, currentWindow: true });
    if (!tab) return;

    api.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => document.body.innerText 
    }, (results) => {
        if (!results || !results[0]) return;
        
        const rawText = results[0].result;
        
        let structuredContent = `=====================================\n`;
        structuredContent += `  ERP DATA EXTRACTION REPORT \n`;
        structuredContent += `=====================================\n\n`;
        structuredContent += rawText;

        // 1. Create the text file Blob
        const blob = new Blob([structuredContent], { type: 'text/plain' });
        const objectUrl = URL.createObjectURL(blob);
        
        // 2. Create an invisible anchor (a) tag element
        const downloadLink = document.createElement('a');
        downloadLink.href = objectUrl;
        downloadLink.download = 'ERP_Student_Data.txt'; // Target filename
        
        // 3. Append to body, click it natively, and remove it immediately
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        
        // 4. Free up browser memory allocation
        setTimeout(() => URL.revokeObjectURL(objectUrl), 100);
    });
});