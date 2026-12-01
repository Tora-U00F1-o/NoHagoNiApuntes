---
asignatura: Software y Estándares para la Web
titulo: Computación en la nube — claves de examen
resumen: Clasificaciones, fronteras de gestión, interpretación de comandos y evidencias del trabajo de Azure con sus límites documentales.
fuente: 6-Computacion-nube.pdf
---

# Computación en la nube — claves de examen

## Nube, infraestructura y escalabilidad

La nube es una metáfora de Internet conectado; su almacenamiento y procesamiento tienen soporte físico. Hay que relacionar dispositivos, sensores y personas con servidores, redes, energía y refrigeración. La escalabilidad permite adaptar recursos al volumen de información; no implica que cualquier aplicación tenga capacidad infinita o disponibilidad garantizada sin condiciones.

El **contenedor** de las páginas de infraestructura es un módulo físico. La figura de una instalación con 400 contenedores y 2.500 servidores por contenedor permite calcular **400 × 2.500 = 1.000.000 servidores** para ese ejemplo. Sus 300 MW se reparten en 200 de computación y 100 de refrigeración y pérdidas; el segundo bloque es un tercio. No se generalizan estas dimensiones a toda nube.

La capa software muestra **Grid, Storage y Queue Service** sobre hardware escalable. El esquema de almacenamiento describe particionado y balanceo al incorporar un servidor, sin desarrollar un algoritmo concreto. Una flecha no permite deducirlo.

[Soporte físico](?u=software-estandares-web%2Fseminarios-computacion-nube#instalaciones-y-contenedores-fisicos) · [Capas y almacenamiento](?u=software-estandares-web%2Fseminarios-computacion-nube#hardware-y-software-de-infraestructura).

## Pública, privada, multicloud e híbrida

La pregunta clave es **qué característica se clasifica**:

| Dato del caso | Clasificación del PDF |
|---|---|
| Infraestructura compartida de proveedor | Pública. |
| Infraestructura dedicada a una organización | Privada, aunque se aloje externamente. |
| Varios proveedores de nubes públicas | Multicloud. |
| Componente público y privado combinados | Híbrida. |

Tener contraseña no convierte una nube en privada. Estar fuera del edificio tampoco demuestra que sea pública. Dos componentes no acreditan por sí solos dos proveedores públicos.

**Caso didáctico:** una privada y dos públicas de proveedores diferentes pueden describir un conjunto híbrido con uso multicloud de las públicas. Son criterios que destacan aspectos distintos; no hay que tratarlos automáticamente como excluyentes.

[Definiciones y ejemplos](?u=software-estandares-web%2Fseminarios-computacion-nube#publica-privada-multicloud-e-hibrida).

## Servicios y fronteras de gestión

**IaaS, PaaS, SaaS y Serverless** describen lo recibido y la gestión. No son alternativas de la misma clasificación que pública o privada.

| Modelo | Ejemplo | Frontera representada |
|---|---|---|
| IaaS | Azure VM | Usuario: aplicaciones, datos, runtime, middleware y SO; proveedor: virtualización, servidores, almacenamiento y red. |
| PaaS | Google App Engine | Usuario: aplicaciones y datos; proveedor: runtime y capas inferiores. |
| SaaS | Gmail, Dropbox | Proveedor: toda la pila dibujada. |
| Serverless | AWS Lambda | Funciones sin gestionar servidores, con escalado automático; no aparece como columna en esa matriz. |

De IaaS a PaaS se delegan adicionalmente **runtime, middleware y sistema operativo**. De PaaS a SaaS, la figura incorpora aplicaciones y datos al bloque del proveedor. En software propio las nueve capas siguen marcadas como gestionadas por el usuario.

**Errores frecuentes:** confundir delegación con desaparición de hardware; atribuir una columna Serverless a una figura que no la incluye; o interpretar toda la pila gestionada en SaaS como una lista exhaustiva de cualquier obligación del cliente. El alcance es el de las capas representadas.

[Niveles de servicio](?u=software-estandares-web%2Fseminarios-computacion-nube#iaas-paas-saas-y-serverless) · [Matriz de gestión](?u=software-estandares-web%2Fseminarios-computacion-nube#reparto-de-gestion).

## Seguridad, proveedores y afirmaciones temporales

Fraccionar, duplicar, distribuir y cifrar son operaciones distintas del esquema de seguridad. Duplicación no demuestra cifrado; el dibujo no acredita un algoritmo particular, todos los permisos ni todas las implementaciones.

El PDF caracteriza AWS, Azure, GCP, IBM y Oracle y enumera beneficios de AWS: pago por uso, escalabilidad, fiabilidad, acceso programático y experiencia. «De momento» encuadra su liderazgo como valoración temporal; no aporta una cuota o comparación de tarifas actual. **Pago por uso no demuestra coste siempre menor ni gratuidad**.

La enumeración JSON, REST y SOAP se conserva con una precisión: JSON es un formato de datos, no la misma clase de concepto que un estilo o protocolo de acceso. No se inventan llamadas a APIs que el material no desarrolla.

[Seguridad](?u=software-estandares-web%2Fseminarios-computacion-nube#seguridad-segun-la-presentacion) · [AWS y límites](?u=software-estandares-web%2Fseminarios-computacion-nube#competencia-y-beneficios-de-aws).

## Cuenta y creación de la VM

El recorrido de estudiante usa correo universitario y muestra 100 USD sin tarjeta. Es información del material, no verificación de elegibilidad o condiciones comerciales actuales. Una cuenta ya existente se documenta mediante motivos y experiencia; esa excepción no elimina las comprobaciones del trabajo de VM.

Para interpretar el formulario, separa:

- **Nombre:** identifica la instancia del ejemplo.
- **Región:** ubicación; el profesor propone cambiarla si falta el tamaño.
- **Imagen:** sistema operativo, Ubuntu Server en el recorrido.
- **Tamaño:** recursos de la máquina y estimación de la captura.
- **Autenticación:** clave pública SSH, usuario `azureuser` y par de claves del ejemplo.

El puerto indicado es **22**. La secuencia incluye **Revisar y crear → validación → revisión → creación y descarga de `.pem`**. Validación no acredita sesión remota; descargar la identidad tampoco demuestra que se haya subido un informe.

Versiones, estimaciones mensuales y valores por defecto corresponden a capturas concretas. No se convierten en disponibilidad o precio garantizados para otra fecha.

[Cuenta](?u=software-estandares-web%2Fseminarios-computacion-nube#cuenta-de-azure-para-estudiantes) · [Configuración](?u=software-estandares-web%2Fseminarios-computacion-nube#imagen-tamano-y-autenticacion) · [Creación y clave](?u=software-estandares-web%2Fseminarios-computacion-nube#validacion-creacion-y-descarga-de-la-clave).

## Leer un comando SSH sin mezclar sus partes

```bash title="Estructura de conexión" origen="ejemplo ya explicado en unidad.md"
ssh -i archivo.pem azureuser@IP_maquinaUBUNTU
```

`archivo.pem` es la identidad **local**, `azureuser` el usuario **remoto** y la parte tras `@` el **destino público**. La opción es `-i` con guion ASCII; el guion largo impreso no debe convertirse en una opción diferente. El marcador de IP se sustituye, no se toma como dirección real ni se copia la IP ajena de una captura.

En macOS/Linux se muestra `chmod 400` sobre el archivo de clave: lectura para propietario y sin permisos de grupo u otros. Aplicarlo a un PDF diferente no ajusta la clave usada después. La instrucción Windows `icacls archivo.pem /inheritance:r` tampoco constituye un diagnóstico universal de todos los fallos de acceso.

Una terminal con saludo de Ubuntu muestra una sesión del ejemplo. Las capturas de distintas versiones y años no prueban una instalación única ni una conexión realizada ahora por el lector.

[SSH Windows](?u=software-estandares-web%2Fseminarios-computacion-nube#conexion-ssh-desde-windows) · [SSH macOS/Linux](?u=software-estandares-web%2Fseminarios-computacion-nube#conexion-ssh-desde-macos-y-linux).

## Demostrar transferencia con SFTP o Bitvise

En SFTP, `put` sube un archivo. `pwd` muestra la ubicación remota y `lpwd` la local; la ayuda distingue también `lcd` y `lls` como operaciones locales. Un cambio local no modifica por ello el directorio remoto. `ls` dentro de la sesión permite comprobar presencia en el destino.

**Caso didáctico:** con directorio remoto `/home/azureuser`, `put informe.pdf` y un listado posterior muestran la subida allí. Eso acredita esa transferencia, no cualquier archivo futuro ni el cierre de recursos. Tener un archivo local o una sesión SSH no basta.

En Bitvise se configuran host, puerto 22, usuario y método `publickey`; se importa y selecciona la identidad correspondiente. **New SFTP Window** abre paneles local y remoto. Importar una clave, conectar y transferir son pasos diferenciables: una ventana abierta sin movimiento de archivos no demuestra la subida.

[SFTP y comandos](?u=software-estandares-web%2Fseminarios-computacion-nube#navegar-transferir-y-comprobar) · [Bitvise](?u=software-estandares-web%2Fseminarios-computacion-nube#ssh-y-sftp-con-bitvise).

## Evidencias, crédito y evaluación

El trabajo exige cuenta documentada y VM Linux comprobada mediante **SSH y SFTP**, con capturas, resultados e incidencias. El profesor exige destruir las VM tras documentar y advierte sobre el saldo; parar no sustituye esa instrucción. El PDF no detalla todos los estados ni costes asociados: la advertencia no es un modelo completo de facturación actual.

Se anuncia test en Campus tras dos seminarios, informe de despliegue y preguntas de teoría. El segundo documento de nube y fechas concretas no se han proporcionado. No se inventan requisitos ausentes o contenido del libro citado.

[Informe y evidencias](?u=software-estandares-web%2Fseminarios-computacion-nube#conservar-evidencias-del-trabajo) · [Advertencia docente](?u=software-estandares-web%2Fseminarios-computacion-nube#advertencia-del-profesor-sobre-el-credito).

## Cómo abordar las preguntas combinadas

Evalúa cada afirmación antes de mirar el conjunto propuesto. «Todas verdaderas» y «todas falsas» son casos extremos; «alguna incorrecta» no significa «exactamente una incorrecta». Cuando se pide contar, cuenta verdades o falsedades según indique el enunciado. Las preguntas con varias secciones explican cada afirmación y enlazan su fundamento.

Los tres niveles contienen 50 preguntas cada uno. Son autoevaluación de estos apuntes, no la evaluación oficial ni evidencia de que se hayan desplegado recursos.

[Test fácil](?cuestionario=software-estandares-web--seminarios-computacion-nube--facil) · [Test medio](?cuestionario=software-estandares-web--seminarios-computacion-nube--medio) · [Test difícil](?cuestionario=software-estandares-web--seminarios-computacion-nube--dificil) · [Resumen](?u=software-estandares-web%2Fseminarios-computacion-nube&vista=resumen) · [Apuntes completos](?u=software-estandares-web%2Fseminarios-computacion-nube).
