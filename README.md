# EcomBoost Agency – Landing para agencia de marketing e-commerce (proyecto simulado)

![Captura de la landing EcomBoost Agency](./screenshot-ecomboost-hero-desktop.png)

## Vista móvil

![Vista móvil – EcomBoost Agency](./screenshot-ecomboost-hero-mobile.png)

EcomBoost Agency es la landing de una agencia ficticia especializada en **hacer crecer tiendas online** con campañas de pago, email marketing y optimización de conversión.  
La he creado como ejemplo de **frontend orientado a marketing**, con foco en e-commerce y decisiones basadas en datos.

> Proyecto simulado para mostrar cómo trabajo el HTML, CSS y JavaScript en el contexto de una agencia de marketing para e-commerce.

---

## Demo

Puedes ver la landing desplegada aquí:

https://ign4fer.github.io/ecomboost-agency-landing/

---

## Sobre el proyecto

El objetivo de esta landing es parecerse a lo que usaría una agencia real para captar clientes de e-commerce:

- Hero claro con propuesta de valor y llamada a la acción.
- Secciones separadas para explicar servicios, forma de trabajar y resultados.
- Copys pensados para responsables de tiendas online (no solo “texto de prueba”).
- Detalles de interacción y animaciones suaves que refuerzan la lectura y la jerarquía visual.

Con este proyecto quiero demostrar:

- Maquetación limpia y responsive.
- Cuidado por la experiencia de usuario en una página de captación.
- Uso de **JavaScript moderno, sin frameworks** para interacciones ligeras y enfocadas a la UX.

---

## Stack y características

### Tecnologías

- **HTML5 semántico**
  - Uso de `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>` y listas estructuradas.
  - Navegación por secciones mediante anclas con scroll suave.

- **CSS3**
  - Diseño **mobile-first** con media queries para tablet y escritorio.
  - Maquetación con **Flexbox** y **CSS Grid**.
  - Paleta propia para EcomBoost (fondos oscuros con acentos verdes y azules).
  - Gradientes y halos de color para dar sensación de producto digital moderno.
  - Componentes reutilizables: tarjetas de servicio, métricas, planes, testimonios, FAQ, etc.

- **JavaScript (ES6), sin frameworks adicionales**
  - Menú móvil con icono hamburguesa y control de `aria-expanded`.
  - Scroll suave al navegar por el menú principal.
  - Acordeón de preguntas frecuentes con animación de apertura/cierre.
  - Aparición suave de bloques al hacer scroll (efecto “reveal” ligero).
  - Pequeña animación de énfasis en la CTA principal.

---

## Estructura de la página

Las secciones principales de la landing son:

1. **Top bar**  
   Mensaje corto con propuesta de valor y refuerzo de credibilidad.

2. **Cabecera fija**  
   Logo de EcomBoost, navegación principal y acceso rápido a la sección de contacto.  
   En móvil, menú compacto con hamburguesa.

3. **Hero**  
   Titular, subtítulo y botones de acción (“Hablar con el equipo”, “Ver servicios”).  
   En el lateral, una tarjeta visual con métricas típicas de e-commerce (ROAS, tasa de conversión, CPA…).

4. **Sección de confianza / clientes**  
   Línea de texto y chips con nombres de marcas/tiendas ficticias para simular social proof.

5. **Servicios principales**  
   Tarjetas con los pilares del servicio para e-commerce (campañas de pago, email marketing, CRO, analítica).

6. **Cómo trabajamos**  
   Tres pasos que explican el enfoque de trabajo con la tienda online: auditoría, estrategia, ejecución y optimización.

7. **Resultados y métricas**  
   Bloques que muestran ejemplos de mejoras en conversión, ROAS y ticket medio, presentados de manera visual.

8. **Planes y niveles de servicio**  
   Tres paquetes (por ejemplo: Launch, Growth, Scale) con un plan central destacado.

9. **Testimonios**  
   Opiniones de responsables de tiendas online ficticias, en un tono coherente con el tipo de cliente.

10. **Preguntas frecuentes (FAQ)**  
    Acordeón con dudas habituales: tiempos de arranque, presupuesto, tipo de tiendas con las que trabajan, etc.

11. **Contacto / CTA final**  
    Textos orientados a “reserva una llamada” y formulario simple para dejar datos básicos del proyecto.

12. **Footer**  
    Resumen de que es un proyecto simulado, enlaces típicos (servicios, recursos, legal) y datos básicos de marca.

---

## Cómo ejecutar el proyecto

No requiere instalación ni dependencias. Es un proyecto estático.

```bash
# Clonar el repositorio
git clone https://github.com/ign4fer/ecomboost-agency-landing.git
cd ecomboost-agency-landing

# Abrir index.html en el navegador
# (doble clic o usando un servidor estático tipo Live Server de VS Code)
