const API_KEY = window.OPENROUTER_KEY || localStorage.getItem('openrouter_key') || '';

const MODEL = 'openrouter/free';

const ROLE = 'Ты дружелюбный AI-помощник. Отвечай кратко (2-3 предложения), понятно и с юмором. Если вопрос сложный, объясняй на примерах.';

async function askAI(question) {
    let answer = null;

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [
                    { role: 'system', content: ROLE },
                    { role: 'user', content: question }
                ],
                temperature: 0.7,
                max_tokens: 500
            })
        });

        if (!response.ok) {
            throw new Error('Ошибка ' + response.status);
        }

        const data = await response.json();
        answer = data.choices[0].message.content;
    } catch (error) {
        console.error('Ошибка ИИ:', error);
    }

    if (!answer) {
        answer = 'ИИ сейчас не отвечает. Попробуйте ещё раз через минуту.';
    }

    return answer;
}

document.addEventListener('DOMContentLoaded', function () {

    // --- Находим элементы на странице ---
    const askBtn = document.getElementById('askBtn');
    const questionInput = document.getElementById('questionInput');
    const answerDiv = document.getElementById('answer');

    // --- Что делаем при нажатии кнопки ---
    function ask() {
        const question = questionInput.value.trim();

        if (question === '') {
            answerDiv.innerHTML = '<p class="hint">Пожалуйста, введите свой вопрос!</p>';
            return;
        }

        answerDiv.innerHTML = '<p class="loading">Думаю...</p>';

        askAI(question).then(function (answer) {
            answerDiv.textContent = answer;
        });
    }

    askBtn.addEventListener('click', ask);
    questionInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') ask();
    });
});