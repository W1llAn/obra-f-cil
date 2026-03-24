# 📋 Especificación de Requerimientos - ConstruApp

**Prototipo de Aplicación Móvil para Gestión de Obras de Construcción**

---

## 🎯 Visión del Producto

Crear un prototipo de aplicación móvil (solo frontend, sin backend) enfocada en la gestión integral de obras de construcción, diseñada específicamente para trabajadores independientes y encargados de obra que necesitan **control total con una interfaz simple y rápida**.

### Objetivo Principal
Permitir al usuario tener control completo de:
- 💰 **Dinero**: Ingresos, egresos y deudas
- 👷 **Trabajadores**: Registro y pagos
- 🧱 **Materiales**: Inventario y consumo
- 📋 **Tareas**: Planificación y avance
- 📊 **Reportes**: Visualización de datos

Todo organizado por múltiples obras/proyectos simultáneamente.

---

## 📱 Características Técnicas Generales

### Arquitectura
- **Tipo**: Frontend-only, sin backend
- **Estado**: React Context API para gestión global
- **Data**: Mock data simulada (datos de prueba)
- **Framework**: React + TypeScript + Vite
- **Estilos**: Tailwind CSS
- **UI Components**: Shadcn/ui

### Enfoque de Diseño
- ✅ Mobile-first (pensado para celular en obra)
- ✅ Interfaz simple e intuitiva
- ✅ Navegación fluida y rápida
- ✅ Botones grandes (para uso con guantes/en campo)
- ✅ Colores diferenciados por tipo de operación
- ✅ Formularios rápidos y eficientes

---

## 🏗️ Módulo: OBRAS

### Descripción
Gestión centralizada de proyectos/obras de construcción. Todo en la app está organizado bajo una obra específica.

### Funcionalidades

#### 1. Listado de Obras (Pantalla Principal)
**Ruta**: `/` (raíz)

**Componentes**:
- Lista scrolleable de obras
- Estado visual (activa/finalizada)
- Resumen financiero por obra (ingresos, egresos, balance)
- Avance visual (%)
- Botón para crear nueva obra
- Botón de notificaciones (bell icon)

**Elementos a Mostrar por Obra**:
- Nombre de la obra
- Nombre del cliente
- Estado (badge con color)
- Presupuesto estimado
- Avance actual (%)
- Dinero invertido vs presupuesto
- Deuda pendiente

#### 2. Crear Nueva Obra
**Modal**: NewObraModal

**Campos Requeridos**:
- Nombre de la obra (string, requerido)
- Cliente (nombre, requerido)
- Presupuesto estimado (número, requerido)
- Descripción (texto, opcional)
- Estado inicial (por defecto: "activa")
- Fecha de inicio (fecha, requerido)

**Validaciones**:
- Presupuesto > 0
- Nombre y cliente no vacíos
- Genera automáticamente un ID único

#### 3. Vista de Detalle de Obra
**Ruta**: `/obras/:id`

**Componente**: ObraDetailPage

**Secciones**:

**a) Encabezado (Header Sticky)**
- Nombre de la obra
- Botón atrás
- Nombre del cliente
- Opción de editar avance

**b) Resumen Financiero**
- Total invertido (sum egresos)
- Total pagado por cliente (sum ingresos)
- Balance/Ganancia (ingresos - egresos)
- Deuda pendiente (presupuesto - ingresos)
- Porcentaje de presupuesto utilizado

**c) Avance de Obra**
- Barra de progreso (%)
- Opción de editar
- Información visual clara

**d) Tareas de la Obra** (preview)
- Listado de 5 tareas más recientes
- Estado visual por tarea
- Nombre y trabajador asignado

**e) Trabajadores Asignados**
- Listado de trabajadores en la obra
- Total pagado cada uno
- Especialidad

**f) Movimientos Recientes** (últimas 5 transacciones)
- Tipo (ingreso/egreso)
- Monto
- Categoría
- Fecha

---

## 💰 Módulo: FINANZAS

### Descripción
Registro y visualización completa de todos los movimientos económicos (ingresos y egresos).

### Funcionalidades

#### 1. Listado de Movimientos
**Ruta**: `/finanzas`

**Componente**: FinanzasPage

**Header**:
- Total Ingresos (color verde/success)
- Total Egresos (color rojo/danger)
- Balance (verde si es positivo, rojo si es negativo)
- Opción de descargar/exportar (simulado)

**Filtros**:
- Por obra (todas / obra específica)
- Por tipo (todos / ingresos / egresos)
- Por categoría (opcional)
- Por rango de fechas (opcional)

**Listado**:
- Tabla/lista de movimientos
- Ordenado por fecha (más recientes primero)
- Columnas: Fecha | Descripción | Categoría | Monto | Tipo | Acciones
- Botón de eliminar por movimiento
- Botón de crear nuevo movimiento

#### 2. Crear Movimiento
**Modal**: NewMovimientoModal

**Campos**:
- Obra (dropdown, requerido)
- Tipo (ingreso / egreso, requerido)
- Monto (número, requerido, > 0)
- Categoría (dropdown, requerido):
  - **Ingresos**: pago_cliente
  - **Egresos**: material, trabajador, herramienta, transporte, otro
- Descripción (texto, requerido)
- Fecha (fecha, requerido, por defecto hoy)
- Firma (checkbox simulado, opcional)
- Evidencia/Foto (simular que se subió, opcional)

**Validaciones**:
- Monto > 0
- Obra, tipo, categoría y descripción no vacíos
- Fecha válida y no futura

**Post-creación**:
- Agregar a lista de movimientos
- Actualizar resumen financiero

#### 3. Editar Movimiento
- Botón en cada fila del listado
- Permitir modificar: monto, descripción, fecha, categoría
- No permitir cambiar tipo (ingreso/egreso)

#### 4. Eliminar Movimiento
- Botón de eliminar (icon trash)
- Confirmación antes de eliminar
- Actualizar resumen automáticamente

---

## 👷 Módulo: TRABAJADORES (dentro de Obra/Finanzas)

### Descripción
Registro de trabajadores y gestión de pagos. Cada trabajador está asociado a una obra específica.

### Funcionalidades

#### 1. Listado de Trabajadores
**Ubicación**: Vista dentro de ObraDetailPage o sección separada

**Información por Trabajador**:
- Nombre
- Especialidad (albañil, fierrero, electricista, peón, etc.)
- Tipo de pago (por día / por tarea)
- Tarifa (diaria o por tarea)
- Total pagado (suma de todos los pagos)
- Estado (activo / inactivo)

#### 2. Crear Trabajador
**Modal**: Dentro de la obra o sección de trabajadores

**Campos**:
- Nombre (requerido)
- Especialidad (dropdown list)
- Tipo de pago (por_dia / por_tarea)
- Tarifa diaria o por tarea (número, requerido, > 0)
- Fecha de incorporación (fecha)
- Descripción/Notas (opcional)

#### 3. Registrar Pago a Trabajador
**Modal**: NewPagoTrabajadorModal

**Campos**:
- Trabajador (dropdown, requerido)
- Obra (auto-completado si se abre desde obra)
- Monto (número, requerido)
- Fecha (fecha, requerido)
- Tipo de pago (por_dia / por_tarea)
- Descripción (ej: "10 días de trabajo", "Instalación puertas")
- Tarea asociada (optional link)

**Post-creación**:
- Crear automáticamente movimiento de egreso en la categoría "trabajador"
- Actualizar total pagado del trabajador
- Actualizar balance de la obra

#### 4. Historial de Pagos
- Listado de todos los pagos del trabajador
- Fechas, montos, descripciones
- Filtro por obra

---

## 📋 Módulo: TAREAS

### Descripción
Gestión de tareas/actividades dentro de cada obra. Permite seguimiento de avance y asignación de trabajadores.

### Funcionalidades

#### 1. Listado de Tareas
**Ruta**: `/tareas`

**Componente**: TareasPage

**Filtros**:
- Por obra (todas / obra específica)
- Por estado (todas / pendiente / en_progreso / terminada)
- Por trabajador asignado

**Vista(s)**:
- **Lista**: Tarjetas o tabla con scroll vertical
- **Kanban**: Columnas por estado (pendiente | en progreso | terminada) - *Implementación futura opcional*

**Información por Tarea**:
- Nombre
- Estado (badge con color)
- Trabajador asignado (nombre)
- Obra asociada
- Fecha de inicio
- Avance (% si aplica)

#### 2. Crear Tarea
**Modal**: NewTareaModal

**Campos**:
- Obra (dropdown, requerido)
- Nombre (requerido)
- Descripción (requerido)
- Fecha de inicio (fecha, requerido)
- Fecha de entrega (fecha, opcional)
- Trabajador asignado (dropdown, opcional)
- Estado inicial (por defecto: pendiente)
- Avance inicial (número 0-100, opcional)

**Validaciones**:
- Nombre no vacío
- Obra seleccionada
- Fechas válidas (inicio <= entrega)

#### 3. Editar Tarea
**Modal**: EditTareaModal

**Campos Editables**:
- Nombre
- Descripción
- Fecha de entrega
- Trabajador asignado
- Estado
- Avance (%)

#### 4. Cambio de Estado
**Acciones Rápidas**:
- Click en el icono de estado (círculo/reloj/checkmark)
- Rotar en ciclo: pendiente → en_progreso → terminada → pendiente
- Actualizar inmediatamente sin modal

#### 5. Marcar Avance
- Input de porcentaje o slider (0-100)
- Actualizar en tiempo real
- Visible en listado

#### 6. Eliminar Tarea
- Botón delete
- Confirmación
- No permite eliminar si tiene movimientos asociados

---

## 🧱 Módulo: MATERIALES (con Inventario)

### Descripción
Registro de inventario de materiales de construcción y control de uso/consumo.

### Funcionalidades

#### 1. Listado de Materiales
**Ruta**: `/materiales`

**Componente**: MaterialesPage

**Resumen Superior**:
- Total de tipos de materiales
- Materiales con stock OK (> threshold)
- Materiales con stock bajo (≤ threshold)

**Filtros**:
- Por categoría (todas / Cemento / Acero / Mampostería / etc.)
- Por estado de stock (todos / stock OK / stock bajo)

**Información por Material**:
- Nombre
- Categoría
- Cantidad disponible
- Cantidad inicial
- Costo unitario
- Costo total en inventario
- Alerta si stock bajo

**Expansible**:
- Click para expandir y ver historial de usos
- Últimos 5 usos del material (obra, cantidad, fecha)

#### 2. Crear Material
**Modal**: NewMaterialModal

**Campos**:
- Nombre (requerido)
- Categoría (dropdown, requerido)
- Cantidad inicial (número, requerido, > 0)
- Unidad (saco, pieza, metro, m³, etc., requerido)
- Costo unitario (número, requerido, > 0)
- Proveedor (opcional)
- Fecha de compra (fecha, opcional)

#### 3. Registrar Uso de Material
**Modal**: NewUsoModal

**Campos**:
- Material (dropdown, requerido)
- Obra (dropdown, requerido)
- Cantidad usada (número, requerido, ≤ disponible)
- Fecha (fecha, requerido)
- Descripción (ej: "Colado losa planta baja")
- Tarea asociada (optional)

**Validaciones**:
- Cantidad ≤ cantidad disponible
- Material tiene cantidad disponible

**Post-creación**:
- Descontar de cantidad disponible
- Agregar al historial de usos
- Registrar fecha de último movimiento

#### 4. Alertas de Stock
- Marcar materiales con stock bajo (visual rojo/warning)
- Setteable threshold (default 20 unidades)

#### 5. Editar Material
- Nombre, categoría, costo unitario
- No permitir editar cantidad (solo mediante usos)

---

## 📊 Módulo: REPORTES

### Descripción
Visualización de datos agregados y análisis de la gestión de obras.

### Funcionalidades

#### 1. Visualizaciones

**a) Ganancia por Obra** (Gráfico de Barras)
- Eje X: Nombres de obras
- Eje Y: Ganancia (ingresos - egresos)
- Mostrar valores positivos (verde) y negativos (rojo)

**b) Gastos por Categoría** (Gráfico Circular/Donut)
- Desglose de egresos por categoría
- Colores diferenciados
- Mostrar montos

**c) Estado de Tareas** (Resumen)
- Total terminadas (verde)
- Total en progreso (amarillo)
- Total pendientes (gris)
- Porcentaje de avance general

**d) Balance General** (Tarjetas)
- Total ingresos (verde)
- Total egresos (rojo)
- Balance neto (color dinámico)

**e) Deudas Pendientes** (Lista o Tabla)
- Deudas por cobrar al cliente (por cada obra no completamente pagada)
- Deudas a trabajadores (simulado, montos pendientes si aplica)
- Totales

#### 2. Filtros
- Por obra (todas / obra específica)
- Por período (último mes / últimos 3 meses / todo)

#### 3. Exportar/Descargar
- Botón simulado para descargar reportes en PDF o CSV (no necesita funcionar realmente)

---

## 🔔 Notificaciones (Simuladas)

### Descripción
Alertas fictivas sobre eventos importantes. Accesibles desde bell icon en header.

### Tipos de Notificaciones

#### 1. Pagos Pendientes
- Mensaje: "Carlos Torres tiene pendiente $150,000 para esta semana"
- Obra: obra-1
- Tipo: pago_pendiente
- Ícono: DollarSign (color verde/income)

#### 2. Tareas Atrasadas
- Mensaje: "La tarea 'Cableado eléctrico' está próxima a vencerse o vencida"
- Obra: obra-2
- Tipo: tarea_atrasada
- Ícono: AlertTriangle (color amarillo/warning)

#### 3. Stock Bajo
- Mensaje: "Arena gruesa tiene solo 8 m³ disponibles. Reabastecer"
- Tipo: material_bajo
- Ícono: Box (color rojo/expense)

#### 4. Info General
- Mensaje: "La Ampliación Bodega Industrial fue marcada como finalizada"
- Tipo: info
- Ícono: Info (color gris/info)

### Panel de Notificaciones
**Ubicación**: Modal accesible desde bell icon
**Funcionalidades**:
- Listado de notificaciones (más recientes primero)
- No leídas arriba, leídas abajo
- Click para marcar como leída
- Puede mostrar contador de no leídas en el icono

---

## 🎨 Diseño UX/UI - Sistema de Colores

### Paleta de Colores

| Elemento | Color | Uso |
|----------|-------|-----|
| **Ingresos** | Verde `#8BC34A` | Dinero que entra, pagos recibidos |
| **Egresos** | Rojo `#F44336` | Dinero que sale, gastos |
| **Accent/Principal** | Azul Navy `#1A237E` | Botones, header |
| **Secundario** | Gris Claro `#F5F5F5` | Fondos, separadores |
| **Texto Primario** | Gris Oscuro `#212121` | Texto principal |
| **Texto Secundario** | Gris Medio `#757575` | Subtítulos, descripciones |
| **Advertencia** | Amarillo/Ámbar | Stock bajo, tareas atrasadas |
| **Éxito/Completado** | Verde Oscuro | Tareas terminadas |

### Tipografía
- **Headings**: Bold, tamaño 24-32px
- **Subheadings**: Bold, tamaño 18-20px
- **Body**: Regular, tamaño 14-16px
- **Small**: Regular, tamaño 12-13px
- **Caption**: Regular, tamaño 10-11px

### Componentes UI
- **Botones**: Grande (48px min altura), esquinas redondeadas
- **Cards**: Sombra suave, bordes redondeados
- **Inputs**: Border claro, focus visible
- **Modales**: Overlay oscuro, modal centrado
- **Top/Bottom Bars**: Sticky, sombra

### Iconografía
- Usar Lucide React icons consistentemente
- Tamaño: 20-24px para navegación, 16-18px para contenido

---

## 🔐 Datos & Estado

### Estructura de Données (Estado Local)

#### Obra
```typescript
{
  id: string
  nombre: string
  cliente: string
  presupuesto: number
  estado: 'activa' | 'finalizada'
  fechaInicio: string (YYYY-MM-DD)
  fechaFin?: string
  descripcion?: string
  avance: number (0-100)
}
```

#### Movimiento
```typescript
{
  id: string
  obraId: string
  tipo: 'ingreso' | 'egreso'
  monto: number
  categoria: 'pago_cliente' | 'material' | 'trabajador' | 'herramienta' | 'transporte' | 'otro'
  fecha: string (YYYY-MM-DD)
  descripcion: string
  firmado?: boolean
}
```

#### Trabajador
```typescript
{
  id: string
  nombre: string
  especialidad: string
  tipoPago: 'por_dia' | 'por_tarea'
  tarifaDiaria?: number
  tarifaTarea?: number
  obraId: string
  activo: boolean
}
```

#### PagoTrabajador
```typescript
{
  id: string
  trabajadorId: string
  obraId: string
  monto: number
  fecha: string
  tipo: 'por_dia' | 'por_tarea'
  descripcion?: string
}
```

#### Tarea
```typescript
{
  id: string
  obraId: string
  nombre: string
  descripcion: string
  estado: 'pendiente' | 'en_progreso' | 'terminada'
  trabajadorId?: string
  fecha: string (fecha inicio)
  fechaFin?: string
  avance: number (0-100)
}
```

#### Material
```typescript
{
  id: string
  nombre: string
  unidad: string
  cantidadDisponible: number
  costoUnitario: number
  categoria: string
}
```

#### UsoMaterial
```typescript
{
  id: string
  materialId: string
  obraId: string
  cantidad: number
  fecha: string
  descripcion: string
}
```

#### Notificacion
```typescript
{
  id: string
  tipo: 'pago_pendiente' | 'tarea_atrasada' | 'material_bajo' | 'info'
  titulo: string
  mensaje: string
  fecha: string
  leida: boolean
  obraId?: string
}
```

### Mock Data
- **Ubicación**: `src/data/mockData.ts`
- Contiene instancias ficticias de todas las entidades
- Se carga al iniciar la app
- Persiste solo en memoria durante la sesión

---

## 🛠️ Stack Técnico

### Frontend
- **React 18** (con TypeScript)
- **React Router v6** (SPA navigation)
- **React Context API** (State management)
- **Vite** (Build tool)
- **Tailwind CSS** (Styling)
- **Shadcn/ui** (UI Components)
- **Lucide React** (Icons)
- **Recharts** (Data visualization)

### Características
- ✅ TypeScript para type safety
- ✅ ESLint + Prettier para code quality
- ✅ Vitest para testing
- ✅ Mobile-responsive design
- ✅ Dark mode ready (Tailwind CSS)

---

## 🚀 Implementación Actual

### Estructura de Carpetas
```
src/
├── components/         # Componentes reutilizables
│   ├── BottomNav.tsx
│   ├── NavLink.tsx
│   ├── NotificacionesPanel.tsx
│   ├── modals/         # Modales para crear/editar
│   └── ui/             # Componentes Shadcn/ui
├── context/
│   └── AppContext.tsx  # Estado global
├── data/
│   └── mockData.ts     # Datos simulados
├── hooks/
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/
│   ├── format.ts       # Funciones de formato
│   └── utils.ts
├── pages/              # Páginas principales
│   ├── Index.tsx
│   ├── ObrasPage.tsx
│   ├── ObraDetailPage.tsx
│   ├── FinanzasPage.tsx
│   ├── MaterialesPage.tsx
│   ├── TareasPage.tsx
│   ├── ReportesPage.tsx
│   └── NotFound.tsx
├── types/
│   └── index.ts        # TypeScript types
├── App.tsx             # Router setup
├── main.tsx            # Entry point
└── index.css           # Global styles
```

### Componentes Implementados
- ✅ BottomNav - Navegación inferior
- ✅ NavLink - Enlace personalizado
- ✅ NotificacionesPanel - Panel de notificaciones
- ✅ Modales: NewObraModal, NewMovimientoModal, NewTareaModal, NewMaterialModal, NewUsoModal

### Páginas Implementadas
- ✅ Obras (Listado)
- ✅ Obra Detail (Detalles)
- ✅ Finanzas
- ✅ Materiales
- ✅ Tareas
- ✅ Reportes
- ✅ NotFound (404)

---

## 📌 Criterios de Aceptación

### Funcionalidad
- [ ] Todos los módulos funcionan correctamente
- [ ] CRUD completo para cada entidad
- [ ] Cálculos financieros correctos
- [ ] Filtros y búsquedas funcionan
- [ ] Notificaciones se muestran correctamente

### UX/UI
- [ ] Interfaz responsive (mobile-first)
- [ ] Botones accesibles (tamaño mínimo 48x48px)
- [ ] Navegación intuitiva
- [ ] Tiempos de respuesta < 200ms
- [ ] Sin errores en consola

### Datos
- [ ] Mock data carga correctamente
- [ ] Estado persiste durante la sesión
- [ ] CRUD actualiza estado global
- [ ] Cálculos se actualizan en tiempo real

### Código
- [ ] TypeScript strict mode
- [ ] ESLint sin warnings
- [ ] Componentes reutilizables
- [ ] Documentación en comentarios

---

## 📅 Roadmap (Futuras Mejoras)

**Fase 2**:
- [ ] Vista Kanban para tareas
- [ ] Exportación a PDF/CSV
- [ ] Fotos/evidencia local
- [ ] Sincronización con backend

**Fase 3**:
- [ ] Autenticación
- [ ] Sincronización en la nube
- [ ] Modo offline
- [ ] Push notifications reales

**Fase 4**:
- [ ] Análisis predictivos
- [ ] Integración con sistemas de pago
- [ ] App nativa (React Native)

---

## 📝 Notas Importantes

1. **Sin Backend**: Todo funciona simulado. Los datos no se persisten más allá de la sesión actual.
2. **Mock Data**: Cargada en `src/data/mockData.ts` y accesible a través de Context API
3. **Diseño Mobile-First**: Optimizado para pantallas pequeñas, escalable a desktop
4. **Simples y Rápida**: UI minimalista sin animaciones complejas
5. **Formularios**: Diseñados para uso rápido con validaciones básicas

---

**Versión**: 1.0  
**Fecha de Creación**: Marzo 2026  
**Estado**: Prototipo Funcional (MVP)
