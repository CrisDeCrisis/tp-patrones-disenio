# Proyecto de Patrones de Diseño en TypeScript

Proyecto académico enfocado en la implementación y práctica de patrones de diseño utilizando TypeScript. Este repositorio demuestra el uso de patrones de diseño fundamentales mediante ejemplos modulares y prácticos.

## 📋 Descripción

Este proyecto implementa cuatro patrones de diseño clásicos de forma modular:

- **Singleton**: Gestión de conexión única a base de datos
- **Factory**: Creación de diferentes tipos de notificadores (Email, SMS, WhatsApp)
- **Adapter**: Abstracción de clientes HTTP (Fetch, Axios)
- **Observer**: Sistema de publicación/suscripción para notificaciones (Profesor-Estudiante)

## 🚀 Tecnologías

- **TypeScript**: Lenguaje principal del proyecto
- **Node.js**: Entorno de ejecución
- **TSX**: Ejecutor de TypeScript sin compilación previa
- **Axios**: Cliente HTTP para el patrón Adapter

## 📁 Estructura del Proyecto

```
src/
├── app.ts                          # Punto de entrada principal
├── adapter/                        # Patrón Adapter
│   ├── classes/
│   │   ├── AxiosAdapter.ts
│   │   ├── FetchAdapter.ts
│   │   └── SimpleHttpClient.ts
│   └── interfaces/
│       └── IHttpClient.ts
├── factory/                        # Patrón Factory
│   ├── classes/
│   │   ├── EmailNotifier.ts
│   │   ├── NotifierFactory.ts
│   │   ├── SmsNotifier.ts
│   │   └── WhatsappNotifier.ts
│   └── interfaces/
│       ├── INotifier.ts
│       └── TChannel.ts
├── observer/                       # Patrón Observer
│   ├── classes/
│   │   ├── Profesor.ts
│   │   └── Student.ts
│   └── interfaces/
│       ├── IPublisher.ts
│       └── ISubscriber.ts
└── singleton/                      # Patrón Singleton
    ├── classes/
    │   └── ConexionDB.ts
    └── interfaces/
        └── IConexionDB.ts
```

## 🔧 Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/CrisDeCrisis/tp-patrones-disenio.git
cd tp-patrones-disenio
```

2. Instalar dependencias:

```bash
yarn install
```

## ▶️ Ejecución

Para ejecutar el proyecto en modo desarrollo:

```bash
yarn dev
```

O ejecutar directamente:

```bash
npx tsx src/app.ts
```

## 📚 Patrones Implementados

### 1. Singleton

Garantiza que una clase tenga una única instancia y proporciona un punto de acceso global a ella. En este proyecto se utiliza para gestionar la conexión a la base de datos.

### 2. Factory

Proporciona una interfaz para crear familias de objetos relacionados sin especificar sus clases concretas. Implementado para la creación de diferentes tipos de notificadores.

### 3. Adapter

Permite que interfaces incompatibles trabajen juntas. Implementado para unificar diferentes clientes HTTP (Fetch y Axios) bajo una interfaz común.

### 4. Observer

Define una dependencia uno-a-muchos entre objetos, de modo que cuando un objeto cambia de estado, todos sus dependientes son notificados. Implementado en el sistema de notificaciones Profesor-Estudiante.

## 🎓 Datos Académicos

**Alumno**: Gonzalez Cristian David

**Materia**: Taller de Lenguajes de Programación III

**Institución**: Instituto Politécnico Formosa

**Profesores**:

- Sanabria Alejandro
- Centurion Agustín
- Chaves Fiore Augusto

---

© 2025 - Proyecto Académico - Instituto Politécnico Formosa
