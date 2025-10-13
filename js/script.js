
// Get all buttons
const filterButtons = document.querySelectorAll('.filter-tab li');

// Get all product cards
const productCards = document.querySelectorAll('.products');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.id;
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        productCards.forEach(card => {
            if (category === 'all' || card.classList.contains(category)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

