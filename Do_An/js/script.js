/**
 * PHUBA - Main JavaScript File
 * Xử lý tất cả các tương tác người dùng và chức năng động
 */

document.addEventListener('DOMContentLoaded', function() {
    // ===== KHỞI TẠO CÁC THÀNH PHẦN =====
    initPasswordToggle();
    initMobileMenu();
    initDateInputs();
    initFormValidation();
    handleResponsive();
    
    // Lắng nghe sự kiện resize cửa sổ
    window.addEventListener('resize', handleResponsive);
    
    // ===== CÁC HÀM KHỞI TẠO =====
    
    /**
     * Khởi tạo chức năng hiển thị/ẩn mật khẩu
     */
    function initPasswordToggle() {
        const togglePasswordButtons = document.querySelectorAll('.toggle-password');
        
        if (!togglePasswordButtons.length) return;
        
        togglePasswordButtons.forEach(button => {
            button.addEventListener('click', function() {
                const passwordInput = this.previousElementSibling;
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                
                // Chuyển đổi biểu tượng mắt
                const icon = this.querySelector('i');
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            });
        });
    }
    
    /**
     * Khởi tạo menu cho thiết bị di động
     */
    function initMobileMenu() {
        // Tạo nút toggle menu
        const menuToggle = document.createElement('div');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        
        const mainMenu = document.querySelector('.main-menu nav');
        if (!mainMenu) return;
        
        const mainMenuParent = mainMenu.parentElement;
        mainMenuParent.insertBefore(menuToggle, mainMenu);
        
        // Xử lý sự kiện click vào nút toggle
        menuToggle.addEventListener('click', function() {
            // Toggle class active cho menu
            mainMenu.classList.toggle('active');
            
            // Chuyển đổi biểu tượng
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
            
            // Thêm hiệu ứng
            if (mainMenu.classList.contains('active')) {
                mainMenu.style.animation = 'slideDown 0.3s ease forwards';
            } else {
                mainMenu.style.animation = 'slideUp 0.3s ease forwards';
            }
        });
    }
    
    /**
     * Khởi tạo giá trị mặc định cho input date
     */
    function initDateInputs() {
        const dateInputs = document.querySelectorAll('input[type="date"]');
        if (!dateInputs.length) return;
        
        const today = new Date();
        const year = today.getFullYear();
        let month = today.getMonth() + 1;
        let day = today.getDate();
        
        // Thêm số 0 phía trước nếu cần
        month = month < 10 ? '0' + month : month;
        day = day < 10 ? '0' + day : day;
        
        const formattedDate = `${year}-${month}-${day}`;
        
        dateInputs.forEach(input => {
            // Đặt giá trị tối thiểu là ngày hôm nay
            input.setAttribute('min', formattedDate);
            
            // Đặt giá trị mặc định nếu chưa có
            if (!input.value) {
                input.value = formattedDate;
            }
        });
    }
    
    /**
     * Khởi tạo kiểm tra hợp lệ cho form
     */
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        if (!forms.length) return;
        
        forms.forEach(form => {
            form.addEventListener('submit', function(event) {
                let isValid = true;
                
                // Kiểm tra các trường bắt buộc
                const requiredFields = form.querySelectorAll('[required]');
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        isValid = false;
                        field.classList.add('error');
                        
                        // Thêm thông báo lỗi
                        showFieldError(field, 'Vui lòng điền thông tin này');
                    } else {
                        field.classList.remove('error');
                        removeFieldError(field);
                    }
                });
                
                // Kiểm tra xác nhận mật khẩu
                const password = form.querySelector('#password');
                const confirmPassword = form.querySelector('#confirm-password');
                if (password && confirmPassword) {
                    if (password.value !== confirmPassword.value) {
                        isValid = false;
                        confirmPassword.classList.add('error');
                        showFieldError(confirmPassword, 'Mật khẩu xác nhận không khớp');
                    }
                }
                
                // Kiểm tra email hợp lệ
                const emailField = form.querySelector('input[type="email"]');
                if (emailField && emailField.value) {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(emailField.value)) {
                        isValid = false;
                        emailField.classList.add('error');
                        showFieldError(emailField, 'Email không hợp lệ');
                    }
                }
                
                if (!isValid) {
                    event.preventDefault();
                }
            });
            
            // Xóa lỗi khi người dùng nhập lại
            const inputFields = form.querySelectorAll('input, select, textarea');
            inputFields.forEach(field => {
                field.addEventListener('input', function() {
                    this.classList.remove('error');
                    removeFieldError(this);
                });
            });
        });
    }
    
    /**
     * Hiển thị thông báo lỗi cho trường input
     */
    function showFieldError(field, message) {
        // Xóa thông báo lỗi cũ nếu có
        removeFieldError(field);
        
        // Tạo thông báo lỗi mới
        const errorMessage = document.createElement('div');
        errorMessage.className = 'field-error';
        errorMessage.textContent = message;
        errorMessage.style.color = '#e74c3c';
        errorMessage.style.fontSize = '0.8em';
        errorMessage.style.marginTop = '5px';
        
        // Chèn thông báo lỗi sau trường input
        field.parentNode.appendChild(errorMessage);
    }
    
    /**
     * Xóa thông báo lỗi của trường input
     */
    function removeFieldError(field) {
        const errorMessage = field.parentNode.querySelector('.field-error');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
    
    /**
     * Xử lý responsive
     */
    function handleResponsive() {
        const windowWidth = window.innerWidth;
        const header = document.querySelector('header');
        
        if (!header) return;
        
        if (windowWidth <= 768) {
            // Chế độ mobile
            if (!header.classList.contains('mobile')) {
                header.classList.add('mobile');
            }
        } else {
            // Chế độ desktop
            header.classList.remove('mobile');
            
            // Reset menu khi chuyển sang desktop
            const mainMenu = document.querySelector('.main-menu nav');
            if (mainMenu) {
                mainMenu.classList.remove('active');
                mainMenu.style.animation = '';
            }
            
            // Reset icon menu toggle
            const menuToggle = document.querySelector('.menu-toggle i');
            if (menuToggle) {
                menuToggle.classList.remove('fa-times');
                menuToggle.classList.add('fa-bars');
            }
        }
    }
    
    /**
     * Thêm hiệu ứng cuộn mượt cho các liên kết trong trang
     */
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                // Bỏ qua nếu là # hoặc không có target
                if (targetId === '#' || !targetId) return;
                
                const targetElement = document.querySelector(targetId);
                if (!targetElement) return;
                
                e.preventDefault();
                
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            });
        });
    }
    
    // Khởi tạo cuộn mượt
    initSmoothScroll();
});

/**
 * Thêm hiệu ứng CSS cho animations
 */
const styleSheet = document.createElement('style');
styleSheet.textContent = `
@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideUp {
    from {
        opacity: 1;
        transform: translateY(0);
    }
    to {
        opacity: 0;
        transform: translateY(-20px);
    }
}

.error {
    border-color: #e74c3c !important;
    animation: shake 0.5s ease-in-out;
}

@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}
`;
document.head.appendChild(styleSheet);
