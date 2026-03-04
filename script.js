document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    const resultSection = document.getElementById('resultSection');
    const errorMessage = document.getElementById('errorMessage');

    calculateBtn.addEventListener('click', () => {
        // Get Inputs
        const name = document.getElementById('internName').value.trim();
        const designation = document.getElementById('designation').value.trim();
        const month = parseInt(document.getElementById('monthSelection').value);
        const prevRevenue = parseFloat(document.getElementById('prevMonthRevenue').value) || 0;
        const currRevenue = parseFloat(document.getElementById('currMonthRevenue').value) || 0;

        // Validation
        if (!name || !designation || isNaN(month)) {
            errorMessage.textContent = 'Please fill in all mandatory fields.';
            return;
        }
        errorMessage.textContent = '';

        // Salary Logic
        const BASE_SALARY = 8000;
        let requiredRevenue = 0;

        // 1. Determine Required Revenue
        if (month >= 1 && month <= 3) {
            requiredRevenue = 40000;
        } else if (month >= 4 && month <= 5) {
            requiredRevenue = 60000;
        } else if (month === 6) {
            requiredRevenue = 80000;
        }

        // 2. Total Revenue Calculation
        const totalRevenue = prevRevenue + currRevenue;

        // 3. Salary Eligibility & Incentive
        let paidBaseSalary = 0;
        let incentive = 0;

        if (totalRevenue >= requiredRevenue) {
            paidBaseSalary = BASE_SALARY;

            // Incentive calculation
            if (totalRevenue > requiredRevenue) {
                const extraRevenue = totalRevenue - requiredRevenue;
                incentive = extraRevenue * 0.10;
            }
        }

        const finalSalary = paidBaseSalary + incentive;

        // Display Results
        displayResults({
            name,
            designation,
            month: `Month ${month}`,
            requiredRevenue,
            totalRevenue,
            baseSalary: paidBaseSalary,
            incentive: incentive,
            finalSalary: finalSalary,
            isMet: totalRevenue >= requiredRevenue
        });
    });

    function displayResults(data) {
        // Fill data
        document.getElementById('resName').textContent = data.name;
        document.getElementById('resDesignation').textContent = data.designation;
        document.getElementById('resMonth').textContent = data.month;
        document.getElementById('resRequired').textContent = formatCurrency(data.requiredRevenue);
        document.getElementById('resTotalGenerated').textContent = formatCurrency(data.totalRevenue);

        document.getElementById('resBaseSalary').textContent = formatCurrency(data.baseSalary);
        document.getElementById('resIncentive').textContent = formatCurrency(data.incentive);
        document.getElementById('resFinalSalary').textContent = formatCurrency(data.finalSalary);

        // Status Badge
        const statusBadge = document.getElementById('salaryStatus');
        if (data.isMet) {
            statusBadge.textContent = '✅ TARGET MET: SALARY APPROVED';
            statusBadge.className = 'status-badge status-met';
        } else {
            statusBadge.textContent = '❌ TARGET NOT MET: NO SALARY PAYABLE';
            statusBadge.className = 'status-badge status-not-met';
        }

        // Show section with animation
        resultSection.classList.remove('hidden');
        resultSection.style.animation = 'none';
        resultSection.offsetHeight; // trigger reflow
        resultSection.style.animation = 'fadeInUp 0.8s ease-out';

        // Dynamic color for final salary
        const finalSalaryEl = document.getElementById('resFinalSalary');
        finalSalaryEl.style.color = data.isMet ? '#34d399' : '#f87171';

        // Scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }

    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    }
});
