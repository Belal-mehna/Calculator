const buttonsContainer = document.querySelector(".buttons")
buttonsContainer.addEventListener("click", (e)=>{
    const btn = e.target.closest("button")
    if (!btn) return;
    const {digit , action , operator} = btn.dataset;
})

