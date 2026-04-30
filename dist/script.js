document.addEventListener('DOMContentLoaded', () => {
    const typeWord = document.getElementById('typeWord');
    const inputTest = document.getElementById('inputTest');
    let startTime;
    let quote;
    const quotes = [
        'I believe that one defines oneself by reinvention.',
        'To not be like your parents. To not be like your friends.',
        'To be yourself. To cut yourself out of stone.',
        'The man who has done his best has done everything.',
        'Why do people talk of the horrors of old age?',
        'I feel like a fine old car with the parts gradually',
        ' but I' + 'm not complaining,...',
        'Those who find growing old terrible are people',
        'what they wanted with their lives.',
        'Pray in your family daily, that yours may be',
        'the number of the families who call upon God.',
    ];
    document.getElementById('startBtn').addEventListener('click', () => {
        const rendomIndex = Math.floor(Math.random() * quotes.length);
        quote = quotes[rendomIndex] || '';
        typeWord.textContent = quote;
        inputTest.removeAttribute('disabled');
        inputTest.focus();
        startTime = new Date().getTime();
        inputTest.value = '';
    });
    inputTest.addEventListener('input', () => {
        const splitInput = inputTest.value;
        if (quote === splitInput) {
            const endTime = new Date().getTime();
            const showTime = (endTime - startTime) / 1000;
            const wordsPerTime = (splitInput.split(' ').length / showTime) * 60;
            document.getElementById('resultDiv').textContent =
                `You typed at ${wordsPerTime.toFixed(2)} words per minute.`;
        }
        else {
            document.getElementById('resultDiv').textContent =
                `You typed is not match`;
        }
    });
});
export {};
//# sourceMappingURL=script.js.map