// Transición de color del header al hacer scroll
        window.addEventListener('scroll', function() {
            const header = document.getElementById('main-header');
            const container = document.getElementById('header-container');
            if (window.scrollY > 50) {
                header.classList.remove('bg-transparent');
                header.classList.add('bg-thalassa-dark/95', 'backdrop-blur-md', 'shadow-lg');
                container.classList.remove('h-24');
                container.classList.add('h-20');
            } else {
                header.classList.remove('bg-thalassa-dark/95', 'backdrop-blur-md', 'shadow-lg');
                header.classList.add('bg-transparent');
                container.classList.remove('h-20');
                container.classList.add('h-24');
            }
        });

        // Menú móvil desplegable
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.getElementById('menu-icon');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (mobileMenu.classList.contains('hidden')) {
                menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            } else {
                menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
            }
        });

        // Cerrar menú móvil al hacer click en enlaces
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            });
        });

        // Funcionalidad de filtros de Suites
        function filterSuites(feature) {
            const cards = document.querySelectorAll('.suite-card');
            
            // Actualizar botones de filtro
            const buttons = document.querySelectorAll('.suite-filter-btn');
            buttons.forEach(btn => {
                btn.classList.remove('bg-thalassa-navy', 'text-white');
                btn.classList.add('bg-white', 'text-thalassa-slate', 'border');
            });

            // Resaltar el seleccionado
            if(feature === 'all') {
                document.getElementById('btn-suite-all').classList.add('bg-thalassa-navy', 'text-white');
            } else if(feature === 'vista-mar') {
                document.getElementById('btn-suite-vista').classList.add('bg-thalassa-navy', 'text-white');
            } else {
                document.getElementById('btn-suite-premium').classList.add('bg-thalassa-navy', 'text-white');
            }

            cards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    if (feature === 'all' || card.getAttribute('data-features').includes(feature)) {
                        card.classList.remove('hidden');
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                }, 300);
            });
        }

        // Funcionalidad de filtros de Galería
        function filterGallery(category) {
            const items = document.querySelectorAll('.gallery-item');
            const buttons = document.querySelectorAll('.gallery-filter-btn');

            buttons.forEach(btn => {
                if (btn.getAttribute('data-filter') === category) {
                    btn.classList.remove('bg-thalassa-ice', 'text-thalassa-slate');
                    btn.classList.add('bg-thalassa-navy', 'text-white');
                } else {
                    btn.classList.remove('bg-thalassa-navy', 'text-white');
                    btn.classList.add('bg-thalassa-ice', 'text-thalassa-slate');
                }
            });

            items.forEach(item => {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    if (category === 'todos' || item.classList.contains(category)) {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.classList.add('hidden');
                    }
                }, 300);
            });
        }

        // Carrusel de Testimonios Inteligente
        let currentTestimonialIndex = 0;
        const totalTestimonials = 3;

        function updateTestimonials() {
            for (let i = 0; i < totalTestimonials; i++) {
                const slide = document.getElementById(`testimonial-${i}`);
                if (i === currentTestimonialIndex) {
                    slide.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
                    slide.classList.add('opacity-100', 'scale-100');
                    if (i !== 0) {
                        slide.classList.remove('absolute');
                    }
                } else {
                    slide.classList.remove('opacity-100', 'scale-100');
                    slide.classList.add('opacity-0', 'scale-95', 'pointer-events-none', 'absolute');
                }
            }
            document.getElementById('carousel-indicator').innerText = `${currentTestimonialIndex + 1} / ${totalTestimonials}`;
        }

        function nextTestimonial() {
            currentTestimonialIndex = (currentTestimonialIndex + 1) % totalTestimonials;
            updateTestimonials();
        }

        function prevTestimonial() {
            currentTestimonialIndex = (currentTestimonialIndex - 1 + totalTestimonials) % totalTestimonials;
            updateTestimonials();
        }

        // Gestión del Modal de Reservas con Cotización en Tiempo Real
        function openBookingModal(experienceName = '') {
            const modal = document.getElementById('booking-modal');
            const selectElement = document.getElementById('modal-experience-select');
            
            // Setear fechas por defecto
            const today = new Date();
            const tomorrow = new Date();
            tomorrow.setDate(today.getDate() + 3); // 3 noches por defecto

            document.getElementById('modal-date-in').value = today.toISOString().split('T')[0];
            document.getElementById('modal-date-out').value = tomorrow.toISOString().split('T')[0];

            if (experienceName) {
                for (let i = 0; i < selectElement.options.length; i++) {
                    if (selectElement.options[i].value === experienceName) {
                        selectElement.selectedIndex = i;
                        break;
                    }
                }
            }
            
            modal.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
            calculateRealTimePrice();
        }

        function closeBookingModal() {
            const modal = document.getElementById('booking-modal');
            modal.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }

        // Calculadora de Precio en Vivo
        function calculateRealTimePrice() {
            const suiteSelect = document.getElementById('modal-suite-select');
            const selectedOption = suiteSelect.options[suiteSelect.selectedIndex];
            const basePrice = parseFloat(selectedOption.getAttribute('data-price')) || 0;

            const dateInValue = document.getElementById('modal-date-in').value;
            const dateOutValue = document.getElementById('modal-date-out').value;
            const guests = parseInt(document.getElementById('modal-guests').value) || 1;
            const promo = document.getElementById('modal-promo').value.trim().toUpperCase();

            let nights = 1;
            if (dateInValue && dateOutValue) {
                const dateIn = new Date(dateInValue);
                const dateOut = new Date(dateOutValue);
                const diffTime = Math.abs(dateOut - dateIn);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
                nights = diffDays > 0 ? diffDays : 1;
            }

            let subtotal = basePrice * nights;
            
            // Incremento suave por huéspedes adicionales a partir de 2 personas
            if (guests > 2) {
                subtotal += (guests - 2) * 50 * nights;
            }

            // Aplicar código promocional "BLUESTAY"
            let discount = 0;
            if (promo === 'BLUESTAY') {
                discount = subtotal * 0.10;
            }

            const grandTotal = subtotal - discount;

            // Renderizar valores
            document.getElementById('calc-base-price').innerText = `$${basePrice}.00 USD`;
            document.getElementById('calc-nights').innerText = `${nights} ${nights === 1 ? 'noche' : 'noches'}`;
            document.getElementById('calc-discount').innerText = discount > 0 ? `-$${discount.toFixed(2)} USD` : `-$0.00 USD`;
            document.getElementById('calc-grand-total').innerText = `$${grandTotal.toFixed(2)} USD`;
        }

        // Gestión de Notificaciones Customizadas
        function showNotification(title, message) {
            const banner = document.getElementById('notification-banner');
            document.getElementById('notif-title').innerText = title;
            document.getElementById('notif-desc').innerText = message;
            
            banner.classList.remove('translate-y-24', 'opacity-0');
            banner.classList.add('translate-y-0', 'opacity-100');
            
            setTimeout(() => {
                hideNotification();
            }, 5000);
        }

        function hideNotification() {
            const banner = document.getElementById('notification-banner');
            banner.classList.remove('translate-y-0', 'opacity-100');
            banner.classList.add('translate-y-24', 'opacity-0');
        }

        // Eventos de Envío de Formularios
        function handleQuickSearch(event) {
            event.preventDefault();
            const inDate = document.getElementById('quick-checkin').value;
            const outDate = document.getElementById('quick-checkout').value;
            
            showNotification('Habitaciones Libres', 'Hemos localizado exclusivas villas frente al mar para sus fechas escogidas.');
            
            // Pasar las fechas al cotizador del modal y abrirlo automáticamente
            setTimeout(() => {
                openBookingModal();
                if (inDate) document.getElementById('modal-date-in').value = inDate;
                if (outDate) document.getElementById('modal-date-out').value = outDate;
                calculateRealTimePrice();
            }, 1000);
        }

        function submitBooking(event) {
            event.preventDefault();
            const suite = document.getElementById('modal-suite-select').value;
            const totalStr = document.getElementById('calc-grand-total').innerText;
            closeBookingModal();
            showNotification('Reservación Confirmada', `Su pre-reservación para la "${suite}" por un estimado de ${totalStr} ha sido enviada con éxito.`);
            document.getElementById('booking-form').reset();
        }

        function handleContactSubmit(event) {
            event.preventDefault();
            showNotification('Mensaje Registrado', 'Hemos recibido su solicitud. Nuestro Conserje de Experiencias se comunicará con usted en breve.');
            event.target.reset();
        }

        function handleNewsletterSubmit(event) {
            event.preventDefault();
            showNotification('¡Bienvenido al Club!', 'Su invitación ha sido procesada de forma correcta. Recibirá novedades de temporada.');
            event.target.reset();
        }

        // CHAT BOT DE CONSERJERÍA AUTOMATIZADO
        function toggleChatWindow() {
            const windowEl = document.getElementById('chat-window');
            windowEl.classList.toggle('hidden');
            windowEl.classList.toggle('flex');
            
            // Hacer scroll abajo al abrir
            const chatMessages = document.getElementById('chat-messages');
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        function handleChatSubmitMessage(event) {
            event.preventDefault();
            const input = document.getElementById('chat-input');
            const text = input.value.trim();
            if (!text) return;

            addChatMessage('Usted', text, 'bg-thalassa-ice text-thalassa-navy self-end rounded-l-lg rounded-br-lg ml-auto');
            input.value = '';

            // Respuesta automática del asistente de Thalassa
            setTimeout(() => {
                processBotResponse(text);
            }, 1000);
        }

        function sendQuickMessage(text) {
            addChatMessage('Usted', text, 'bg-thalassa-ice text-thalassa-navy self-end rounded-l-lg rounded-br-lg ml-auto');
            setTimeout(() => {
                processBotResponse(text);
            }, 1000);
        }

        function addChatMessage(sender, message, classes) {
            const chatMessages = document.getElementById('chat-messages');
            const div = document.createElement('div');
            div.className = `flex flex-col space-y-1 ${sender === 'Usted' ? 'items-end' : 'items-start'}`;
            
            div.innerHTML = `
                <span class="text-[10px] text-gray-400 font-bold">${sender}</span>
                <div class="p-3 shadow-sm max-w-[80%] leading-relaxed ${classes}">
                    ${message}
                </div>
            `;
            chatMessages.appendChild(div);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        function processBotResponse(query) {
            let reply = "Lamento no entender del todo. Puede consultar directamente a nuestro correo de experiencias o llamarnos directamente.";
            const q = query.toLowerCase();

            if (q.includes('spa') || q.includes('masaje') || q.includes('talasoterapia')) {
                reply = "El circuito termal de talasoterapia está abierto de 08:00 a 20:00 horas. Los huéspedes de nuestras residencias y Overwater Villas disfrutan de acceso premium libre diario.";
            } else if (q.includes('yate') || q.includes('barco') || q.includes('mar')) {
                reply = "Ofrecemos charters privados con tripulación propia y catering gourmet. Pregunte por nuestras excursiones privadas al atardecer en el golfo.";
            } else if (q.includes('transporte') || q.includes('aeropuerto') || q.includes('llegar')) {
                reply = "Disponemos de transfers privados en Mercedes Clase S o helicóptero privado desde el aeropuerto internacional. Por favor, indíquelo al rellenar el formulario de reserva.";
            } else if (q.includes('hola') || q.includes('buenas')) {
                reply = "¡Hola! Un placer asistirle hoy. Cuénteme, ¿desea información de nuestras habitaciones de lujo, el spa o los traslados privados?";
            }

            addChatMessage('Conserjería Thalassa', reply, 'bg-white text-thalassa-navy rounded-r-lg rounded-bl-lg');
        }
