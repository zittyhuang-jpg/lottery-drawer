document.addEventListener('DOMContentLoaded', () => {
    // 元素選擇
    const drawButton = document.getElementById('draw-button');
    const resetButton = document.getElementById('reset-button');
    const drawnNumberDisplay = document.getElementById('drawn-number');
    const drawnTextDisplay = document.getElementById('drawn-text');
    const instruction = document.getElementById('instruction');
    const historyList = document.getElementById('history-list');
    const drawnCountSpan = document.getElementById('drawn-count');

    // 抽籤範圍
    const MIN_NUMBER = 1;
    const MAX_NUMBER = 33;
    
    // 所有可抽取的號碼 (使用 Set 以便快速檢查和刪除)
    let availableNumbers = new Set(Array.from({ length: MAX_NUMBER - MIN_NUMBER + 1 }, (_, i) => i + MIN_NUMBER));
    
    // 已抽出的號碼
    let drawnNumbers = [];

    // 隨機搭配的文字列表
    const accompanyingTexts = [
        "的下一號",
        "的上一號",
        "隨機指定一位幸運兒",
        "左邊的那位同學",
        "右邊的那位同學",
        "你的回答將是今天課程的精華！",
        "期待你精采絕倫的回答！",
        "請同學給予熱烈掌聲！"
    ];

    /**
     * 從可用號碼中隨機抽取一個。
     * @returns {number | null} 抽中的號碼或 null (如果已全部抽出)。
     */
    function getRandomNumber() {
        if (availableNumbers.size === 0) {
            return null; // 所有號碼已抽出
        }
        
        // 將 Set 轉換為 Array 以便進行隨機索引
        const numbersArray = Array.from(availableNumbers);
        const randomIndex = Math.floor(Math.random() * numbersArray.length);
        const drawn = numbersArray[randomIndex];

        // 從可用號碼中移除
        availableNumbers.delete(drawn);
        drawnNumbers.push(drawn);

        return drawn;
    }

    /**
     * 從搭配文字列表中隨機抽取一個。
     * @returns {string} 隨機抽中的文字。
     */
    function getRandomText() {
        const randomIndex = Math.floor(Math.random() * accompanyingTexts.length);
        return accompanyingTexts[randomIndex];
    }

    /**
     * 執行抽籤動作。
     */
    function drawLottery() {
        // 1. 禁用按鈕，防止重複點擊
        drawButton.disabled = true;
        
        // 2. 清除舊的顯示結果 (觸發 CSS 隱藏/過渡效果)
        drawnNumberDisplay.classList.remove('show');
        drawnTextDisplay.classList.remove('show');
        
        const drawnNumber = getRandomNumber();
        
        // 3. 檢查是否已全部抽出
        if (drawnNumber === null) {
            drawnNumberDisplay.textContent = "😅";
            drawnTextDisplay.textContent = "所有號碼都已抽出！請重設。";
            instruction.textContent = "抽籤結束。";
            drawButton.disabled = true;
            resetButton.disabled = false;
            return;
        }

        const drawnText = getRandomText();

        // 模擬「滾動/跳動」的視覺效果 (可選)
        instruction.textContent = "抽取中...";
        drawnNumberDisplay.textContent = "❓";
        drawnTextDisplay.textContent = "";

        // 設定延遲，讓使用者感覺到抽籤過程
        setTimeout(() => {
            // 4. 更新結果顯示
            instruction.textContent = "恭喜這位幸運兒！";
            drawnNumberDisplay.textContent = drawnNumber;
            drawnTextDisplay.textContent = drawnText;
            
            // 5. 觸發 CSS 顯示/過渡效果
            drawnNumberDisplay.classList.add('show');
            drawnTextDisplay.classList.add('show');

            // 6. 更新歷史紀錄
            updateHistory(drawnNumber);

            // 7. 重新啟用按鈕
            drawButton.disabled = false;

            // 8. 檢查是否還有剩餘號碼
            if (availableNumbers.size === 0) {
                drawButton.disabled = true;
            }
            resetButton.disabled = false;

        }, 1000); // 延遲 1 秒顯示結果
    }

    /**
     * 更新歷史紀錄列表和計數。
     * @param {number} number - 剛抽出的號碼。
     */
    function updateHistory(number) {
        // 更新計數
        drawnCountSpan.textContent = drawnNumbers.length;
        
        // 創建歷史紀錄項目
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.textContent = number;
        
        // 將新項目添加到歷史列表的開頭
        historyList.prepend(historyItem);
    }

    /**
     * 重設所有抽籤狀態。
     */
    function resetLottery() {
        // 重置號碼集
        availableNumbers = new Set(Array.from({ length: MAX_NUMBER - MIN_NUMBER + 1 }, (_, i) => i + MIN_NUMBER));
        drawnNumbers = [];

        // 清空歷史紀錄
        historyList.innerHTML = '';
        drawnCountSpan.textContent = 0;

        // 清空結果顯示
        drawnNumberDisplay.classList.remove('show');
        drawnTextDisplay.classList.remove('show');
        drawnNumberDisplay.textContent = "";
        drawnTextDisplay.textContent = "";
        instruction.textContent = "點擊下方按鈕開始抽籤";

        // 重啟按鈕
        drawButton.disabled = false;
        resetButton.disabled = true;
    }

    // --- 事件監聽 ---
    drawButton.addEventListener('click', drawLottery);
    resetButton.addEventListener('click', resetLottery);
    
    // 網頁載入時先執行一次重設 (確保初始狀態正確)
    resetLottery();
});