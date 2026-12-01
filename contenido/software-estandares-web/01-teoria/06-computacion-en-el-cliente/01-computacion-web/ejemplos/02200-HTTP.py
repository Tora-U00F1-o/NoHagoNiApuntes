# 02200-HTTP.py
# # -*- coding: utf-8 -*-
""""
Procesamiento del protocolo HTTP

@version 1.1 16/Mayo/2020
@author: Juan Manuel Cueva Lovelle. Universidad de Oviedo
"""

import http.client
import pprint

def verHTTP(sitioWeb):
    """Función verHTTP(sitioWeb)
Visualiza por pantalla el protocolo HTTP

Version: 1.1 16/Mayo/2020
Author: Juan Manuel Cueva Lovelle. Universidad de Oviedo
    """
    try:
        
        conexion = http.client.HTTPConnection(sitioWeb)
        conexion.request("GET", "/")
        respuesta = conexion.getresponse()
        
    except:
        print ('No se puede conectar al sitio Web ', sitioWeb)
        exit()

    print("\nInformación del protocolo HTTP")
    
    if respuesta.version==10:
        versionHTTP="HTTP/1.0"
    if respuesta.version==11:
        versionHTTP="HTTP/1.1"
        
    print("Versión            = ", versionHTTP)
    print("Puerto HTTP        = ", http.client.HTTP_PORT)
    print("Puerto HTTPS       = ", http.client.HTTPS_PORT)
    print("Tipo de contenidos = ", respuesta.headers['Content-type'])
    print("Fecha              = ", respuesta.headers['Date'])
    print("Status             = ", respuesta.status)
    print("Reason             = ", respuesta.reason)
    
    print("\nLista de headers como diccionario:")
    headers = dict(respuesta.getheaders())
    pprint.pprint(headers)

    print("\nContenidos:")
    contenidos = respuesta.read()
    print("len(contenidos)    = ", len(contenidos), " bytes")
    archivo = open("contenidos-"+sitioWeb+".html", "wb")
    archivo.write(contenidos)
    archivo.close()
    print("Creado el archivo = ","contenidos-"+sitioWeb+".html")
         
def main():
    """Prueba de la función verHTTP()"""
    
    print(verHTTP.__doc__)
    
    miSitioWeb = input("Introduzca el sitio Web = ")
    
    verHTTP(miSitioWeb)

if __name__ == "__main__":
    main()    
