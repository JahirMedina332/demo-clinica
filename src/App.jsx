import React, { useState } from 'react';

export default function App() {
  // Reemplaza con tu número real de WhatsApp Business (ej. 593987654321)
  const rumiLabsWhatsapp = "593987348083";

  const [selectedService, setSelectedService] = useState("Diseño de Sonrisa y Carillas");
  const [selectedDoctor, setSelectedDoctor] = useState("Dra. Valeria Mendoza — Estética Dental");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const services = [
    {
      name: "Diseño de Sonrisa y Carillas",
      duration: "45 min",
      price: "Desde $45",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80",
      desc: "Armonización dental digital, blanqueamiento láser y carillas ultrafinas sin desgaste.",
    },
    {
      name: "Ortodoncia Invisible",
      duration: "30 min",
      price: "Valoración $25",
      image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80",
      desc: "Alineadores transparentes personalizados con escaneo 3D de alta precisión.",
    },
    {
      name: "Implantes y Rehabilitación",
      duration: "60 min",
      price: "Diagnóstico 3D",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80",
      desc: "Recuperación estética y funcional con implantes suizos de titanio biocompatible.",
    },
    {
      name: "Limpieza Ultrasónica & Spa Dental",
      duration: "40 min",
      price: "$35",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80",
      desc: "Profilaxis profunda indolora con aeropulidor de bicarbonato y fluorización.",
    },
  ];

  const reviews = [
    {
      name: "Camila Cevallos",
      treatment: "Diseño de Sonrisa",
      text: "Tenía pánico al dentista hasta que vine aquí. El escaneo 3D me permitió ver cómo quedaría mi sonrisa antes de empezar. Súper puntuales.",
    },
    {
      name: "Sebastián Morales",
      treatment: "Ortodoncia Invisible",
      text: "Agendé por la web en 1 minuto y me confirmaron enseguida por WhatsApp. Las instalaciones en La Carolina son impecables.",
    },
    {
      name: "Paola Terán",
      treatment: "Limpieza Ultrasónica",
      text: "Cero dolor y un trato muy humano. Me explicaron cada paso con cámaras intraorales y sin costos sorpresa.",
    },
  ];

  const faqs = [
    {
      q: "¿La primera cita de valoración tiene algún costo?",
      a: "La valoración diagnóstica tiene un costo de $25 (incluye escaneo digital y plan de tratamiento). Si inicias tu tratamiento ese mismo día, ese valor se abona al 100%.",
    },
    {
      q: "¿Aceptan tarjetas de crédito o planes de financiamiento?",
      a: "Sí, aceptamos todas las tarjetas de crédito con planes de hasta 12 meses sin intereses en tratamientos de ortodoncia, implantes y diseño de sonrisa.",
    },
    {
      q: "¿Qué pasa si necesito reagendar mi cita?",
      a: "Puedes modificar tu horario sin penalización avisando con al menos 4 horas de anticipación directamente a nuestro WhatsApp.",
    },
    {
      q: "¿Atienden emergencias dentales el mismo día?",
      a: "Reservamos espacios diarios para urgencias por dolor agudo o fracturas dentales. Escríbenos por WhatsApp para asignarte atención prioritaria.",
    },
  ];

  const timeSlots = ["09:00 AM", "10:00 AM", "11:30 AM", "03:00 PM", "04:30 PM", "06:00 PM"];

  const handleBooking = (e) => {
    e.preventDefault();
    if (!patientName || !selectedDate) {
      alert("Por favor ingresa tu nombre y selecciona una fecha para simular la cita.");
      return;
    }

    const message = `Hola *Aura Dental Studio* 🦷, deseo agendar una cita desde su página web:

👤 *Paciente:* ${patientName}
📞 *Teléfono:* ${patientPhone || "No especificado"}
🦷 *Tratamiento:* ${selectedService}
🩺 *Especialista:* ${selectedDoctor}
📅 *Fecha:* ${selectedDate}
⏰ *Horario:* ${selectedTime}

_(Mensaje generado desde la Demo Web creada por Rumi Labs)_`;

    window.open(`https://wa.me/${rumiLabsWhatsapp}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
      <div
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          className="min-h-screen bg-gradient-to-b from-[#B6FFFF]/25 via-white to-[#8ED8F8]/15 text-[#243F5A] antialiased selection:bg-[#367BAA] selection:text-white"
      >
        {/* BANNER SUPERIOR RUMI LABS */}
        <div className="bg-[#102B46] text-white text-xs py-2.5 px-4 border-b border-[#243F5A]">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
            <span className="bg-[#367BAA] text-white font-bold px-2.5 py-0.5 rounded text-[11px]">
              DEMO EN VIVO
            </span>
              <span className="text-[#8ED8F8]">
              Prototipo web creado por <strong className="text-white">Rumi Labs</strong>
            </span>
            </div>
            <a
                href={`https://wa.me/${rumiLabsWhatsapp}?text=${encodeURIComponent(
                    "Hola Rumi Labs, vi la demo de Aura Dental Studio y quiero una web así para mi negocio."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B6FFFF] hover:underline font-semibold"
            >
              ¿Quieres una web así para tu negocio? Escríbenos →
            </a>
          </div>
        </div>

        {/* NAVBAR */}
        <header className="bg-white/85 backdrop-blur-lg border-b border-[#8ED8F8]/40 sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#102B46] to-[#367BAA] text-[#B6FFFF] flex items-center justify-center font-extrabold text-xl shadow-md shadow-[#367BAA]/20">
                A
              </div>
              <div>
              <span className="font-extrabold text-lg text-[#102B46] block leading-none tracking-tight">
                Aura<span className="font-normal text-[#367BAA]">Dental</span>
              </span>
                <span className="text-[10px] text-[#5499C8] font-bold tracking-widest uppercase">
                Studio • Quito
              </span>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#243F5A]">
              <a href="#tratamientos" className="hover:text-[#367BAA] transition">Tratamientos</a>
              <a href="#testimonios" className="hover:text-[#367BAA] transition">Pacientes</a>
              <a href="#agendar" className="hover:text-[#367BAA] transition">Agendar</a>
              <a href="#ubicacion" className="hover:text-[#367BAA] transition">Ubicación</a>
            </nav>

            <a
                href="#agendar"
                className="bg-[#367BAA] hover:bg-[#243F5A] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition shadow-md shadow-[#367BAA]/25"
            >
              Reservar Cita
            </a>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-[#B6FFFF]/60 border border-[#8ED8F8] text-[#102B46] text-xs font-bold px-3.5 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-[#367BAA] animate-pulse"></span>
              Odontología Estética y Digital • La Carolina
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#102B46] leading-[1.12] tracking-tight">
              Diseñamos sonrisas naturales con{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#367BAA] to-[#5499C8]">
              tecnología sin dolor
            </span>
            </h1>
            <p className="mt-5 text-[#243F5A]/85 text-base md:text-lg leading-relaxed">
              Escaneo digital 3D, especialistas certificados y atención sin tiempos de espera. Agenda tu valoración en menos de 1 minuto.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <a
                  href="#agendar"
                  className="bg-gradient-to-r from-[#102B46] to-[#367BAA] hover:opacity-95 text-white font-semibold px-7 py-4 rounded-full text-center transition shadow-lg shadow-[#367BAA]/30 hover:-translate-y-0.5"
              >
                Agendar Valoración Online
              </a>
              <a
                  href="#tratamientos"
                  className="bg-white hover:bg-[#B6FFFF]/30 text-[#102B46] border border-[#5499C8]/50 font-semibold px-7 py-4 rounded-full text-center transition"
              >
                Explorar Servicios
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 pt-6 border-t border-[#8ED8F8]/50">
              <div>
                <div className="text-2xl font-extrabold text-[#102B46]">+2,400</div>
                <div className="text-xs text-[#5499C8] font-semibold">Sonrisas diseñadas</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#102B46]">4.9 ★</div>
                <div className="text-xs text-[#5499C8] font-semibold">Reseñas en Google</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#102B46]">0% Dolor</div>
                <div className="text-xs text-[#5499C8] font-semibold">Tecnología láser</div>
              </div>
            </div>
          </div>

          {/* IMAGEN HERO CON TARJETA FLOTANTE */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl shadow-[#367BAA]/20 border-4 border-white aspect-[4/3]">
              <img
                  src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80"
                  alt="Consultorio odontológico moderno"
                  className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl shadow-[#102B46]/10 border border-[#8ED8F8]/60 max-w-xs sm:absolute -bottom-6 -left-6 mt-4 sm:mt-0">
              <div className="flex items-center gap-3">
                <img
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80"
                    alt="Dra. Valeria Mendoza"
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#367BAA]"
                />
                <div>
                  <p className="text-xs font-extrabold text-[#102B46]">Confirmación Inmediata</p>
                  <p className="text-[11px] text-[#243F5A]/80">Directo a tu WhatsApp sin llamadas</p>
                  <span className="inline-block mt-1 text-[10px] font-bold text-[#102B46] bg-[#B6FFFF] px-2.5 py-0.5 rounded-full">
                  ● Cupos disponibles hoy
                </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRATAMIENTOS */}
        <section id="tratamientos" className="max-w-6xl mx-auto px-4 py-16 border-t border-[#8ED8F8]/40">
          <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#367BAA]">
            Especialidades
          </span>
            <h2 className="text-3xl font-extrabold text-[#102B46] mt-1">
              Tratamientos diseñados para ti
            </h2>
            <p className="mt-2 text-sm text-[#243F5A]/80">
              Selecciona una especialidad para preseleccionarla en nuestro calendario.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv, idx) => (
                <div
                    key={idx}
                    className="bg-white rounded-3xl overflow-hidden border border-[#8ED8F8]/50 hover:border-[#367BAA] hover:shadow-xl hover:shadow-[#367BAA]/15 transition duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="h-44 overflow-hidden relative">
                      <img
                          src={srv.image}
                          alt={srv.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-3 right-3 bg-[#102B46]/90 backdrop-blur-sm text-[#B6FFFF] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {srv.price}
                  </span>
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] text-[#5499C8] font-bold">⏱ {srv.duration}</span>
                      <h3 className="font-bold text-[#102B46] text-base mt-1">{srv.name}</h3>
                      <p className="mt-2 text-xs text-[#243F5A]/80 leading-relaxed">{srv.desc}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <a
                        href="#agendar"
                        onClick={() => setSelectedService(srv.name)}
                        className="block text-center text-xs font-bold bg-[#B6FFFF]/40 group-hover:bg-[#367BAA] group-hover:text-white text-[#102B46] border border-[#8ED8F8]/60 py-3 rounded-xl transition"
                    >
                      Agendar servicio →
                    </a>
                  </div>
                </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section id="testimonios" className="max-w-6xl mx-auto px-4 py-10">
          <div className="bg-gradient-to-br from-[#102B46] via-[#243F5A] to-[#367BAA] rounded-[2rem] p-8 md:p-12 text-white shadow-xl shadow-[#102B46]/20">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8ED8F8]">
                Experiencias Reales
              </span>
                <h2 className="text-2xl md:text-3xl font-extrabold mt-1">
                  Lo que dicen nuestros pacientes
                </h2>
              </div>
              <div className="text-sm text-[#102B46] font-bold bg-[#B6FFFF] px-4 py-2 rounded-full self-start">
                ★★★★★ 4.9/5 en Google Reviews
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((rev, i) => (
                  <div
                      key={i}
                      className="bg-white/10 backdrop-blur-md border border-[#8ED8F8]/25 p-6 rounded-2xl flex flex-col justify-between"
                  >
                    <p className="text-sm text-white/95 leading-relaxed italic">"{rev.text}"</p>
                    <div className="mt-5 pt-4 border-t border-white/15">
                      <p className="font-bold text-sm text-white">{rev.name}</p>
                      <p className="text-xs text-[#8ED8F8] font-medium">{rev.treatment}</p>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* BLOQUE DOBLE EQUILIBRADO: FORMULARIO (IZQUIERDA) + PREGUNTAS FRECUENTES (DERECHA) */}
        <section id="agendar" className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* FORMULARIO DE AGENDAMIENTO (7 COLUMNAS) */}
            <div className="lg:col-span-7 bg-white rounded-[2rem] shadow-xl shadow-[#367BAA]/15 border border-[#8ED8F8]/60 overflow-hidden">
              <div className="bg-[#102B46] p-6 md:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                <span className="text-xs uppercase tracking-widest text-[#8ED8F8] font-bold">
                  Reserva Online
                </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold mt-1">Agenda tu Cita</h2>
                  <p className="text-white/75 text-sm mt-1">
                    Confirmación directa a nuestro WhatsApp oficial.
                  </p>
                </div>
                <div className="bg-[#243F5A] border border-[#5499C8]/40 px-4 py-2 rounded-2xl text-xs text-[#B6FFFF] font-semibold self-start sm:self-center">
                  ⚡ Respuesta en &lt; 5 min
                </div>
              </div>

              <form onSubmit={handleBooking} className="p-6 md:p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#102B46] uppercase mb-2">
                      1. Tratamiento
                    </label>
                    <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full rounded-xl border border-[#5499C8]/50 px-3.5 py-3 text-sm text-[#102B46] bg-white focus:outline-none focus:border-[#367BAA]"
                    >
                      {services.map((s, i) => (
                          <option key={i} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#102B46] uppercase mb-2">
                      2. Especialista
                    </label>
                    <select
                        value={selectedDoctor}
                        onChange={(e) => setSelectedDoctor(e.target.value)}
                        className="w-full rounded-xl border border-[#5499C8]/50 px-3.5 py-3 text-sm text-[#102B46] bg-white focus:outline-none focus:border-[#367BAA]"
                    >
                      <option>Dra. Valeria Mendoza — Estética Dental</option>
                      <option>Dr. Andrés Villacís — Ortodoncia e Implantes</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#102B46] uppercase mb-2">
                      3. Fecha deseada
                    </label>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#5499C8]/50 px-3.5 py-3 text-sm text-[#102B46] focus:outline-none focus:border-[#367BAA]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#102B46] uppercase mb-2">
                      4. Horario disponible
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {timeSlots.map((slot) => (
                          <button
                              type="button"
                              key={slot}
                              onClick={() => setSelectedTime(slot)}
                              className={`py-2 text-[11px] font-bold rounded-xl border transition ${
                                  selectedTime === slot
                                      ? "bg-[#367BAA] text-white border-[#367BAA] shadow-sm"
                                      : "bg-[#B6FFFF]/25 text-[#243F5A] border-[#8ED8F8]/60 hover:border-[#367BAA]"
                              }`}
                          >
                            {slot}
                          </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#8ED8F8]/40">
                  <div>
                    <label className="block text-xs font-bold text-[#102B46] uppercase mb-2">
                      5. Nombre completo
                    </label>
                    <input
                        type="text"
                        placeholder="Ej. María Fernanda López"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#5499C8]/50 px-3.5 py-3 text-sm text-[#102B46] focus:outline-none focus:border-[#367BAA]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#102B46] uppercase mb-2">
                      6. Celular
                    </label>
                    <input
                        type="tel"
                        placeholder="Ej. 099 876 5432"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#5499C8]/50 px-3.5 py-3 text-sm text-[#102B46] focus:outline-none focus:border-[#367BAA]"
                    />
                  </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#243F5A] via-[#367BAA] to-[#5499C8] hover:opacity-95 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-[#367BAA]/30 text-sm md:text-base"
                >
                  Confirmar Cita por WhatsApp →
                </button>
              </form>
            </div>

            {/* COLUMNA DERECHA: PREGUNTAS FRECUENTES + GARANTÍA (5 COLUMNAS) */}
            <div id="faq" className="lg:col-span-5 space-y-4">
              <div className="bg-white p-6 md:p-7 rounded-[2rem] border border-[#8ED8F8]/60 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-[#367BAA]">
                Resuelve tus dudas
              </span>
                <h3 className="text-xl font-extrabold text-[#102B46] mt-1 mb-5">
                  Preguntas Frecuentes
                </h3>

                <div className="space-y-3">
                  {faqs.map((item, idx) => (
                      <div key={idx} className="border border-[#8ED8F8]/60 rounded-2xl overflow-hidden">
                        <button
                            type="button"
                            onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                            className="w-full px-4 py-3.5 text-left font-bold text-xs sm:text-sm text-[#102B46] flex items-center justify-between hover:bg-[#B6FFFF]/20 transition gap-3"
                        >
                          <span>{item.q}</span>
                          <span className="text-[#367BAA] text-lg font-extrabold shrink-0">
                        {openFaq === idx ? "−" : "+"}
                      </span>
                        </button>
                        {openFaq === idx && (
                            <div className="px-4 pb-4 text-xs text-[#243F5A]/85 leading-relaxed border-t border-[#8ED8F8]/30 pt-3 bg-[#B6FFFF]/10">
                              {item.a}
                            </div>
                        )}
                      </div>
                  ))}
                </div>
              </div>

              {/* TARJETA DE RESPALDO RÁPIDO */}
              <div className="bg-gradient-to-r from-[#102B46] to-[#243F5A] text-white p-6 rounded-[2rem] border border-[#5499C8]/30">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8ED8F8]">
                  Atención Garantizada
                </p>
                <p className="font-bold text-base mt-1">¿Prefieres escribirnos directamente?</p>
                <p className="text-xs text-white/80 mt-1 leading-relaxed">
                  Nuestro equipo de recepción responde consultas sobre seguros, radiografías y presupuestos al instante.
                </p>
                <a
                    href={`https://wa.me/${rumiLabsWhatsapp}?text=${encodeURIComponent(
                        "Hola Aura Dental Studio, tengo una consulta antes de agendar mi cita."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block bg-[#B6FFFF] hover:bg-white text-[#102B46] font-bold text-xs px-5 py-2.5 rounded-full transition"
                >
                  Consultar por WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* UBICACIÓN CON MAPA */}
        <section id="ubicacion" className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid md:grid-cols-12 gap-8 items-center bg-white p-6 md:p-8 rounded-[2rem] border border-[#8ED8F8]/60 shadow-sm">
            <div className="md:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#367BAA]">
              Ubicación
            </span>
              <h2 className="text-2xl font-extrabold text-[#102B46]">Visítanos en Quito</h2>
              <div className="space-y-3 pt-2 text-sm text-[#243F5A]">
                <p>
                  <strong className="text-[#102B46]">📍 Dirección:</strong> Av. República del Salvador N34-183 y Suiza, Torre Médica, Piso 4.
                </p>
                <p>
                  <strong className="text-[#102B46]">🕒 Horarios:</strong> Lun - Vie 08:30 a 19:00 | Sáb 09:00 a 14:00.
                </p>
                <p>
                  <strong className="text-[#102B46]">🚗 Parqueadero:</strong> Privado gratuito para pacientes.
                </p>
              </div>
            </div>

            <div className="md:col-span-7 h-72 rounded-2xl overflow-hidden border border-[#8ED8F8]/60">
              <iframe
                  title="Ubicación Aura Dental Studio"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.795838477629!2d-78.4836924250354!3d-0.1818129998163951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a7ce85f6f97%3A0x6a0c5e9c9a2e2e0!2sAv.%20Rep%C3%BAblica%20del%20Salvador%2C%20Quito!5e0!3m2!1ses!2sec!4v1700000000000!5m2!1ses!2sec"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>

        {/* BOTÓN FLOTANTE DE WHATSAPP */}
        <a
            href={`https://wa.me/${rumiLabsWhatsapp}?text=${encodeURIComponent(
                "Hola, quisiera hacer una consulta en Aura Dental Studio"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-5 right-5 z-50 bg-[#102B46] hover:bg-[#367BAA] text-[#B6FFFF] hover:text-white border border-[#5499C8]/50 font-bold text-xs px-4 py-3.5 rounded-full shadow-2xl flex items-center gap-2 transition hover:scale-105"
        >
          <span>💬</span>
          <span>Chat Directo</span>
        </a>

        {/* FOOTER */}
        <footer className="bg-[#102B46] text-[#8ED8F8] py-10 px-4 text-center text-xs mt-10">
          <p className="text-white font-semibold text-sm">Aura Dental Studio — Odontología Estética & Digital</p>
          <p className="mt-1">Quito, Ecuador • Todos los derechos reservados</p>
          <div className="mt-6 pt-6 border-t border-[#243F5A] text-[#5499C8]">
            Sitio web demostrativo desarrollado por{" "}
            <a
                href={`https://wa.me/${rumiLabsWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B6FFFF] font-semibold hover:underline"
            >
              Rumi Labs
            </a>
          </div>
        </footer>
      </div>
  );
}