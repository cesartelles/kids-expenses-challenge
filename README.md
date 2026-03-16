# INSTRUCCIONES DE EJECUCION

## Backend

cd backend
npm install
npm run start:dev
El backend queda disponible en http://localhost:3000

## Frontend

cd frontend
npm install
npm run dev
El frontend queda disponible en http://localhost:5173

# NOTAS DE LA PRUEBA TECNICA

## Frontend

- No esta orientado al rendimiento, si no, a reducir acoplamiento, aumentar escalabilidad y a la separacion de capas.
- La página del listado de Expenses, es propensa de por si a crecer rápidamente. Es natural que pronto se quisiera implementar
  un componente de filtrado y por ejemplo una paginacion.
- Por ese motivo agrege un hook useExpenseList que encapsule el estado que será utiliado por los descendientes de expenses list page (filtros, tablas, componentes dentro de filtros, etc). Este hook, también desacopla a la ui del mecanismo de estado usado, en ese caso el api context. Usando useExpenseList nos seria mas facil migrar a otro gestor de estado.
- Las paginas de editar y crear me parecieron mas estables, al menos en un futuro inmediato. Asi que los estados se manejaron a nmivel pagina y luego a nivel formulario.
- Se uso dtos y mappers para desacoplar lo que viene de la base de datos, de lo que esta en la ui.

## Backend

- Ante la incertidumbre de un app de la cual no se sabe cuanto va a crecer, se priorizo una arquitectura basada en capas inspirada en clear Architecture
  con enfoque hexagonal.
- Asi que hubo una clara separacion de features/capas empezando por la de transporte (app) y pasando por application/domain/insfrastructure.
- Se implementaron errores de application y domain que al final interceptados por el controller para luego transformar a error http.
- El patron repositorio nos permitio de una forma elegante de implemengar un repositorio en memoria y la posibilidad de cambiar luego a otro repo peristente.

## Puntos no implementados

- No se NextJs para front porque basicamente no creo que era relevante para demostrar escalabilidad, desacoplamiento ni separacion de capas.
- CQRS tampoco me parecio relevante para mosstrar una arquitectura escalable, principalemte en tan poco tiempo.
- No alcanzo tiempo para swagger.
- Logs que son muy importantes pero no quedo tiempo.
