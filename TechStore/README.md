# TechStore - Proyecto Final

## Estructuras y Algoritmos II

Universidad Autonoma de Occidente
Ingenieria Informatica
Periodo 2026-2

### Integrante

- Johan Steve Espinosa - 2240525

## Descripcion

TechStore es una plataforma web de comercio electronico de productos tecnologicos, desarrollada como proyecto academico para aplicar estructuras de datos en un entorno funcional.

Permite consultar productos, realizar busquedas, administrar un carrito, generar pedidos simulados y comunicarse con un administrador mediante un chat en tiempo real.

## Enlaces del proyecto

- Plataforma: https://techstore-uao.netlify.app/
- Diseno Figma: https://www.figma.com/design/IxAaosTaYEB6A1Ymwv6y1B/Untitled?node-id=0-1
- Repositorio: https://github.com/johansteveespinosa-lgtm/EstructurasYAlgoritmos2
- Rama: ProyectoFinal-TechStore

## Tecnologias

- React
- JavaScript
- Vite
- Sass y SCSS Modules
- React Router
- Supabase
- PostgreSQL
- Supabase Auth
- Supabase Realtime
- Lucide React
- Figma
- Netlify
- Git y GitHub

## Estructuras de datos implementadas

| Estructura | Aplicacion |
|---|---|
| Lista enlazada | Gestion de productos y cantidades del carrito |
| Cola FIFO | Procesamiento de pedidos pendientes |
| Arbol binario de busqueda | Ordenamiento y filtrado por precios |
| Trie | Busqueda de productos por prefijos |
| Grafo | Relaciones y recomendaciones de productos |

Las estructuras se implementaron mediante clases propias de JavaScript dentro de src/structures.

## Funcionalidades

### Cliente

- Registro e inicio de sesion.
- Catalogo de productos.
- Busqueda y autocompletado.
- Filtros por categoria y precio.
- Consulta de productos relacionados.
- Carrito de compras.
- Confirmacion de pedidos simulados.
- Historial de pedidos.
- Chat de soporte en tiempo real.

### Administrador

- Panel de administracion.
- Creacion, edicion y eliminacion de productos.
- Gestion de inventario.
- Procesamiento de pedidos mediante una cola FIFO.
- Actualizacion del estado de pedidos.
- Comunicacion con clientes.

## Arquitectura

El proyecto utiliza componentes reutilizables, contextos globales, hooks personalizados, servicios y rutas protegidas.

    src/
        components/
        context/
        helpers/
        hooks/
        pages/
        routes/
        services/
        structures/
        styles/
        App.jsx
        main.jsx

## Base de datos

Supabase proporciona almacenamiento persistente mediante PostgreSQL.

Tablas principales:

- profiles
- categories
- products
- orders
- order_items
- messages
- product_relations

Se utiliza Row Level Security para controlar el acceso a los datos y funciones de base de datos para gestionar las transacciones de pedidos.

## Instalacion local

1. Clonar la rama ProyectoFinal-TechStore.
2. Ejecutar npm install.
3. Crear el archivo .env.local con las variables publicas de Supabase requeridas por src/services/supabase.js.
4. Ejecutar npm run dev.

Las credenciales privadas no deben almacenarse en el repositorio.

## Compilacion

    npm run build

## Despliegue

La aplicacion se encuentra desplegada en Netlify. Se utiliza un archivo _redirects para permitir la navegacion mediante React Router.

## Alcance y limitaciones

- Proyecto exclusivamente academico.
- Las compras son simuladas y no incluyen pagos reales.
- El procesamiento FIFO se implementa en el cliente.
- Algunos productos utilizan iconos como representacion visual.
- Las fotografias de terceros requieren revision de sus permisos de reutilizacion antes de una distribucion definitiva.

## Resultados

La plataforma integra cinco estructuras de datos con funcionalidades de comercio electronico, autenticacion, persistencia de datos y comunicacion en tiempo real.

Las funcionalidades principales fueron probadas localmente y en el despliegue de Netlify.

