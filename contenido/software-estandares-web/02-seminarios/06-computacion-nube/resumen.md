---
asignatura: Software y Estándares para la Web
titulo: Computación en la nube — resumen
resumen: Primera lectura sobre tipos de nube, niveles de servicio y el recorrido docente de VM Linux, SSH y SFTP en Azure.
fuente: 6-Computacion-nube.pdf
---

# Computación en la nube — resumen

## Recursos conectados y soporte físico

La **computación en la nube** relaciona dispositivos y personas con almacenamiento, procesamiento y aplicaciones a través de Internet. El seminario destaca escalabilidad, disponibilidad, seguridad y costes como ventajas del modelo. Los centros de datos, la energía, la refrigeración y las comunicaciones —incluidos cables submarinos— siguen siendo su soporte físico.

La estructura se explica mediante hardware escalable y una capa software con **Grid Service, Storage Service y Queue Service**. Al incorporar servidores de almacenamiento, el esquema indica particionado y balanceo de datos. No desarrolla el algoritmo concreto. Los contenedores de las fotografías son módulos físicos de servidores, no una tecnología de empaquetado de software explicada en la unidad.

[Ver infraestructura](?u=software-estandares-web%2Fseminarios-computacion-nube#estructura-fisica-y-capas-de-infraestructura).

## Dos clasificaciones que conviene separar

Los tipos de nube describen su organización:

| Tipo | Rasgo del material |
|---|---|
| Pública | Infraestructura compartida del proveedor. |
| Privada | Dedicada a una organización, en instalaciones propias o externas. |
| Multicloud | Varias nubes públicas de proveedores distintos. |
| Híbrida | Combinación de pública y privada. |

Los **niveles de servicio** describen lo que se ofrece y el reparto de gestión. **IaaS**, como Azure VM, proporciona infraestructura; el usuario mantiene aplicaciones, datos, runtime, middleware y sistema operativo en la matriz. **PaaS**, como App Engine, deja aplicaciones y datos al usuario y delega las capas inferiores. **SaaS**, como Gmail o Dropbox, ofrece aplicaciones listas para usar y delega la pila representada. **Serverless**, como Lambda, ejecuta funciones sin que el usuario gestione servidores y con escalado automático; no significa ausencia de soporte físico.

[Tipos de nube](?u=software-estandares-web%2Fseminarios-computacion-nube#publica-privada-multicloud-e-hibrida) · [Niveles y responsabilidades](?u=software-estandares-web%2Fseminarios-computacion-nube#reparto-de-gestion).

## Proveedores y alcance de las afirmaciones

El PDF cita AWS, Azure, GCP, IBM y Oracle y presenta beneficios de AWS como pago por uso, escalabilidad y acceso programático. Su valoración de liderazgo es temporal y no aporta una comparación actual de cuotas o precios. El esquema de seguridad combina fraccionamiento, duplicación, distribución y cifrado, sin verificar la arquitectura de todos los servicios.

[Ver proveedores](?u=software-estandares-web%2Fseminarios-computacion-nube#proveedores-citados) y [AWS](?u=software-estandares-web%2Fseminarios-computacion-nube#competencia-y-beneficios-de-aws).

## Del registro a la máquina Linux

El recorrido de **Azure para estudiantes** usa correo de la Universidad de Oviedo. Las capturas anuncian 100 USD y ausencia de tarjeta en esa modalidad; no constituyen una comprobación de condiciones actuales o elegibilidad particular.

En el portal se entra en **Máquinas virtuales → Crear → Máquina virtual**. Se revisan suscripción, grupo de recursos, nombre y región, y se eligen imagen Ubuntu Server, tamaño y autenticación con clave pública SSH. El ejemplo utiliza `azureuser` y puerto **22**. Después se valida, crea y descarga el archivo privado **`.pem`**. Versiones, precios y valores por defecto pertenecen a las capturas del material.

[Cuenta de estudiante](?u=software-estandares-web%2Fseminarios-computacion-nube#cuenta-de-azure-para-estudiantes) · [Creación de VM](?u=software-estandares-web%2Fseminarios-computacion-nube#creacion-de-una-maquina-virtual-linux).

## Conexión y transferencia son comprobaciones distintas

La conexión mostrada es `ssh -i archivo.pem azureuser@IP_maquinaUBUNTU`: archivo local de identidad, usuario remoto y destino tienen funciones diferentes. La IP es un marcador que debe sustituirse. En macOS y Linux se muestra `chmod 400` sobre la clave antes de conectar. El ajuste Windows con `icacls` no se presenta como diagnóstico completo de cualquier fallo de permisos.

**SFTP** permite transferir: `sftp -i archivo.pem azureuser@IP_maquinaUBUNTU` abre la sesión; `put nombreArchivo` sube un archivo y `ls` ayuda a comprobarlo remotamente. `pwd` consulta el directorio remoto y `lpwd` el local. Tener una sesión SSH no acredita una subida.

Bitvise ofrece una alternativa gráfica: host, puerto 22, usuario, método `publickey`, importación y selección de clave. **New SFTP Window** abre los paneles de archivos para comprobar acceso y transferencia.

[SSH](?u=software-estandares-web%2Fseminarios-computacion-nube#conexion-ssh-desde-windows) · [SFTP](?u=software-estandares-web%2Fseminarios-computacion-nube#navegar-transferir-y-comprobar) · [Bitvise](?u=software-estandares-web%2Fseminarios-computacion-nube#ssh-y-sftp-con-bitvise).

## Documentar y repasar

El trabajo pide informe de despliegue con capturas, resultados e incidencias de cuenta y VM, incluidos SSH y SFTP. El profesor exige destruir las máquinas después de documentar y advierte del crédito. El PDF no desglosa todos los estados y costes de Azure. Tampoco aporta el segundo seminario de nube ni fechas concretas de evaluación.

[Claves de examen](?u=software-estandares-web%2Fseminarios-computacion-nube&vista=examen) · [Apuntes completos](?u=software-estandares-web%2Fseminarios-computacion-nube) · [Test fácil](?cuestionario=software-estandares-web--seminarios-computacion-nube--facil) · [Test medio](?cuestionario=software-estandares-web--seminarios-computacion-nube--medio) · [Test difícil](?cuestionario=software-estandares-web--seminarios-computacion-nube--dificil).
