# 🌊 Sistema de Diseño Dinámico - Proyectos Ambientales

## ✨ Características Principales

### 1. **Temas Dinámicos (Claro/Oscuro)**
- **Botón flotante** en la esquina inferior derecha (🌙/☀️)
- Cambia automáticamente entre tema claro y oscuro
- La preferencia se guarda en localStorage

### 2. **Colores Basados en Tema de Ríos**
#### Tema Claro:
- **Primario**: Azul océano (#0066cc)
- **Agua**: Turquesa (#00b4d8)
- **Tierra**: Marrón (#8b6914)
- **Fondo**: Azul claro (#f0f8ff)

#### Tema Oscuro:
- **Primario**: Cian brillante (#00d4ff)
- **Agua**: Azul profundo (#0099cc)
- **Tierra**: Arena dorada (#d4a574)
- **Fondo**: Azul muy oscuro (#0a1929)

### 3. **Animaciones Incluidas**

| Animación | Descripción | Duración |
|-----------|-------------|----------|
| **flujo-agua** | Onda de agua en el header | 8s infinita |
| **bajada-suave** | Aparición suave de elementos | 0.6s |
| **resplandor** | Efecto luminoso en títulos | 2s infinita |
| **hover-lift** | Botones que se elevan al pasar | 0.3s |
| **pulse-onda** | Onda del botón de tema | 0.6s |
| **deslizar-derecha** | Menú que aparece deslizando | 0.5s |

### 4. **Diseño Responsive**
- ✅ Pantallas grandes (Desktop)
- ✅ Tablets (768px)
- ✅ Móviles (480px y menos)

## 📁 Archivos Nuevos/Modificados

### Nuevos:
- **`js/tema.js`** - Sistema de gestión de temas y colores dinámicos
- Este archivo contiene la clase `TemaRios` que maneja todo

### Modificados:
- **`css/style.css`** - Sistema completo con variables CSS y animaciones
- **`quiz.html`** - Integrado el tema dinámico
- **`index.html`** - Integrado el tema dinámico
- **`informacion.html`** - Integrado el tema dinámico
- **`contacto.html`** - Integrado el tema dinámico
- **`trespuestas.html`** - Integrado el tema dinámico
- **`rioocosingo.html`** - Integrado el tema dinámico
- **`rioamarillo.html`** - Integrado el tema dinámico
- **`riosabinal.html`** - Integrado el tema dinámico
- **`prueba.html`** - Integrado el tema dinámico
- **`prueba2.html`** - Integrado el tema dinámico

## 🚀 Cómo Usar

### Para agregar el tema a nuevas páginas:

1. **En el `<head>`:**
```html
<link rel="stylesheet" href="./css/style.css">
```

2. **Al final antes de `</body>`:**
```html
<button id="btn-cambiar-tema">🌙</button>
<script src="./js/tema.js"></script>
```

3. **Opcional - Personalizar footer:**
```html
<footer>
    <p>&copy; 2026 Proyectos Ambientales - Conservación de Ríos 💧</p>
</footer>
```

### Usar Variables CSS en Estilos Personalizados:

```css
/* En tus estilos personalizados */
.mi-elemento {
    color: var(--color-primario);
    background: var(--color-agua);
    border: 1px solid var(--color-borde);
    padding: var(--padding-md);
}
```

## 🎨 Variables CSS Disponibles

```css
/* Colores */
--color-primario      /* Principal (azul) */
--color-secundario    /* Secundario (verde) */
--color-agua          /* Agua/Turquesa */
--color-tierra        /* Tierra/Marrón */
--color-fondo         /* Fondo de página */
--color-texto         /* Texto principal */
--color-borde         /* Bordes */

/* Espaciado */
--padding-sm          /* 8px */
--padding-md          /* 16px */
--padding-lg          /* 24px */

/* Transiciones */
--transition-smooth   /* all 0.3s ease */
--transition-fast     /* all 0.2s ease */
```

## 🎯 Cambiar el Tema Programáticamente

```javascript
// Acceder el objeto tema global
if (tema) {
    tema.cambiarTema();  // Cambiar a tema opuesto
    tema.aplicarTema('claro');  // Cambiar a tema específico
    console.log(tema.obtenerTemaActual());  // Ver tema actual
}
```

## 🌓 Estructura del Sistema

```
Tema Dinámico
├── Clase TemaRios (en tema.js)
│   ├── Constructor (aplica tema guardado)
│   ├── aplicarTema()
│   ├── cambiarTema()
│   └── obtenerTemaActual()
├── Variables CSS (en style.css)
│   └── Cambian según html[data-tema]
└── LocalStorage
    └── Guarda preferencia del usuario
```

## 💡 Notas Importantes

- El sistema detecta y guarda automáticamente la preferencia del usuario
- Las animaciones son suaves y no ralentizan el sitio
- El diseño es completamente responsivo
- Compatible con Bootstrap 5.3.8
- Los colores se ajustan perfectamente a la temática ambiental de ríos

## 🔧 Solucionar Problemas

**P: El botón de tema no aparece**
- A: Verifica que `js/tema.js` esté en la carpeta correcta

**P: Los colores no cambian**
- A: Recarga la página (Ctrl+F5) para limpiar caché

**P: Las animaciones van lentas**
- A: Comprueba en DevTools si hay JavaScript errores

---

**Creado**: Abril 2026 | **Tema**: Ríos y Conservación Ambiental 🌿💧
