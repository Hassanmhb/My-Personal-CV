
        function generatePDF() {
            const element = document.getElementById('cv-content');
            const options = {
                margin: 0.2,
                filename: 'Hassan_Baig_Software_Engineer_CV.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 3 },
                jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
            };
            html2pdf().set(options).from(element).save();
        }