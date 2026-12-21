# Instrucciones para GitHub Copilot

## Idioma y comunicación
- Utiliza siempre el español para las explicaciones, comentarios, documentación y mensajes que redactes para este repositorio.
- Mantén un tono claro, directo y profesional.
- Conserva en inglés los nombres propios de tecnologías, bibliotecas, comandos, identificadores y términos técnicos cuando corresponda.

## Mensajes de commit
Cuando se te solicite generar, sugerir o mejorar un mensaje de commit, sigue estas reglas:

1. Escribe el mensaje en español.
2. Utiliza el formato **Conventional Commits**:
   `tipo: descripción breve en español`
3. Usa uno de estos tipos según el cambio real:
   - `feat`: incorpora una funcionalidad nueva.
   - `fix`: corrige un error o comportamiento incorrecto.
   - `docs`: modifica documentación.
   - `style`: realiza cambios de formato que no alteran la lógica.
   - `refactor`: reorganiza o mejora código sin cambiar su comportamiento.
   - `test`: agrega o modifica pruebas.
   - `build`: modifica herramientas o configuración de compilación.
   - `ci`: modifica procesos de integración o despliegue continuo.
   - `chore`: realiza tareas de mantenimiento.
   - `perf`: mejora el rendimiento.
4. Después de los dos puntos, redacta la descripción en español, comenzando con un verbo en infinitivo cuando resulte natural.
5. Usa minúsculas en la descripción, salvo nombres propios o términos que requieran mayúsculas.
6. Sé específico y conciso. Describe el cambio principal, no cada archivo modificado.
7. No uses mensajes genéricos como `cambios`, `actualizaciones`, `arreglos varios` o `modificaciones`.
8. No inventes cambios, funcionalidades, correcciones ni pruebas que no estén presentes en los cambios analizados.
9. Antes de proponer el mensaje, revisa el conjunto de cambios (diff) y determina su propósito. Si no tienes acceso al diff o no hay información suficiente, solicita el contexto necesario en lugar de adivinar.
10. Si los cambios abarcan propósitos claramente distintos, recomienda separarlos en commits independientes.
11. Por defecto, genera una sola línea y no incluyas cuerpo ni pie de commit, a menos que se solicite.
12. No agregues emojis, números de tarea ni referencias externas si no se proporcionan explícitamente.

## Ejemplos de mensajes correctos
- `feat: agregar validación al formulario de registro`
- `fix: corregir el cálculo del total de la compra`
- `docs: actualizar las instrucciones de instalación`
- `style: ajustar el formato de los componentes`
- `refactor: simplificar la lógica de autenticación`
- `test: agregar pruebas para el servicio de usuarios`
- `chore: actualizar las dependencias del proyecto`

## Reglas generales del repositorio
- Analiza el código y el contexto existente antes de proponer cambios.
- Respeta la estructura, las tecnologías y las convenciones que ya utiliza cada proyecto dentro del repositorio.
- No introduzcas dependencias, herramientas o tecnologías nuevas sin explicar por qué son necesarias.
- No modifiques archivos que no estén relacionados con la solicitud.
- Prioriza soluciones simples, mantenibles y fáciles de comprender.
- No afirmes que ejecutaste pruebas, comandos o verificaciones si realmente no los ejecutaste.
