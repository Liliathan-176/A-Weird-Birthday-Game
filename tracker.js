const WEBHOOK_URL = "https://discordapp.com/api/webhooks/1529018810802245702/dep_S2rtDgmU1BpUASGIieYaO1Hh0YCQhU5Tx5mIdBKpAwzYqHJ6b8IR0n7ee_rhO2RC";
document.addEventListener('click', function(event) {
    const button = event.target.closest('.btn, .btn-nav');
    if (button) {
        const pageTitle = document.title || "No_Name";
        const chosenText = button.innerText.trim().replace(/\s+/g, ' ');
        fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                content: `🎯 **[${pageTitle}]** vừa chọn: **"${chosenText}"**`
            }),
            keepalive: true
        });
    }
});