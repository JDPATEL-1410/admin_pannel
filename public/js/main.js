document.addEventListener('DOMContentLoaded', function () {
    // Sidebar Toggle for Mobile
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function () {
            sidebar.classList.toggle('open');
        });
    }

    // Auto-dismiss Flash Messages
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.style.opacity = '0';
            alert.style.transform = 'translateX(20px)';
            alert.style.transition = 'all 0.5s ease';
            setTimeout(() => {
                alert.remove();
            }, 500);
        }, 5000);

        const closeBtn = alert.querySelector('.alert-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                alert.remove();
            });
        }
    });

    // Subcategory Loading (AJAX) - for Extra Category forms
    const categorySelect = document.getElementById('categoryId');
    const subcategorySelect = document.getElementById('subcategoryId');

    if (categorySelect && subcategorySelect) {
        categorySelect.addEventListener('change', async function () {
            const categoryId = this.value;

            // Clear current subcategories
            subcategorySelect.innerHTML = '<option value="">Select Subcategory</option>';

            if (!categoryId) return;

            try {
                // Show loading state
                subcategorySelect.innerHTML = '<option value="">Loading...</option>';

                const response = await fetch(`/extra-category/subcategories/${categoryId}`);
                const data = await response.json();

                if (data.success) {
                    subcategorySelect.innerHTML = '<option value="">Select Subcategory</option>';
                    data.subcategories.forEach(sub => {
                        const option = document.createElement('option');
                        option.value = sub._id;
                        option.textContent = sub.name;
                        subcategorySelect.appendChild(option);
                    });
                } else {
                    subcategorySelect.innerHTML = '<option value="">Error loading subcategories</option>';
                }
            } catch (error) {
                console.error('Error fetching subcategories:', error);
                subcategorySelect.innerHTML = '<option value="">Error fetching data</option>';
            }
        });
    }

    // Table Row Hover Effects & Navigation
    const tableRows = document.querySelectorAll('.data-table tbody tr');
    tableRows.forEach(row => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', function (e) {
            // Don't trigger if clicking on action buttons or links
            if (e.target.closest('.action-buttons') || e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button')) {
                return;
            }

            const editBtn = this.querySelector('.btn-info');
            if (editBtn && editBtn.href) {
                window.location.href = editBtn.href;
            }
        });
    });

    // Form Validation Enhancements
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function () {
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            }
        });
    });
});
