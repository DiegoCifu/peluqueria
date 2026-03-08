/**
 * BLOOM HAIR - Lógica de Interacción
 * Manejo de menú responsive y optimización de carga.
 */

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('hamburger-btn');
    const menu = document.getElementById('nav-menu');

    // Validación de existencia de elementos para evitar errores en consola
    if (btn && menu) {
        // Toggle del menú hamburguesa
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            btn.classList.toggle('active');
            menu.classList.toggle('open');
        });

        // Cierre automático al seleccionar un enlace
        const navLinks = menu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                btn.classList.remove('active');
                menu.classList.remove('open');
            });
        });

        // Cierre al hacer click fuera del menú (Mejora de UX)
        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !btn.contains(e.target)) {
                btn.classList.remove('active');
                menu.classList.remove('open');
            }
        });
    }

    // Efecto de scroll para el header
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            header.style.boxShadow = 'none';
        }
    });
});