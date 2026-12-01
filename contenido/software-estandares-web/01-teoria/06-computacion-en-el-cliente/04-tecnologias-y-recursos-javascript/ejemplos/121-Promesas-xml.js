// 121-Promesas-xml.js
// Usa promesas
// Genera JSON a partir de una expreión xPath sobre un archivo XML
// Versión 1.0 25/10/2025 Juan Manuel Cueva Lovelle. Universidad de Oviedo

class XPathEvaluatorApp {
  constructor([
    inputArchivo, inputXPath, inputPrefijo, inputURI,
    selectPrefijos, botonEvaluar,
    mensaje, salidaXML, salidaJSON
  ]) {
    this.inputArchivo = inputArchivo;
    this.inputXPath = inputXPath;
    this.inputPrefijo = inputPrefijo;
    this.inputURI = inputURI;
    this.selectPrefijos = selectPrefijos;
    this.botonEvaluar = botonEvaluar;
    this.mensaje = mensaje;
    this.salidaXML = salidaXML;
    this.salidaJSON = salidaJSON;
    this.resultadoJSON = "";
    this.xmlDoc = null;

    this.botonEvaluar.addEventListener("click", () => this.evaluarXPath());
    this.inputArchivo.addEventListener("change", () => this.mostrarXML());
  }

  mostrarXML() {
    const archivo = this.inputArchivo.files[0];
    if (!archivo) return;

    const lector = new FileReader();
    lector.onload = () => {
      const texto = lector.result;
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(texto, "application/xml");

      const errorNode = xmlDoc.querySelector("parsererror");
      if (errorNode) {
        this.salidaXML.textContent = "";
        this.xmlDoc = null;
        this.mensaje.textContent = "❌ El archivo XML no está bien formado.";
        return;
      }

      this.xmlDoc = xmlDoc;
      this.salidaXML.textContent = "";
      const arbol = this.renderizarArbolXML(xmlDoc.documentElement);
      if (arbol) this.salidaXML.appendChild(arbol);

      const mapa = this.extraerNamespaces(xmlDoc);
      this.mostrarPrefijos(mapa);
      this.mensaje.textContent = "✅ XML cargado correctamente.";
    };
    lector.readAsText(archivo);
  }

  extraerNamespaces(xmlDoc) {
    const raiz = xmlDoc.documentElement;
    const mapa = {};
    for (let attr of raiz.attributes) {
      if (attr.name === "xmlns") {
        mapa["(sin prefijo)"] = attr.value;
      } else if (attr.name.startsWith("xmlns:")) {
        const prefijo = attr.name.split(":")[1];
        mapa[prefijo] = attr.value;
      }
    }
    return mapa;
  }

  mostrarPrefijos(mapa) {
    this.selectPrefijos.innerHTML = "";
    for (let [prefijo, uri] of Object.entries(mapa)) {
      const opcion = document.createElement("option");
      opcion.value = prefijo;
      opcion.textContent = `${prefijo} → ${uri}`;
      this.selectPrefijos.appendChild(opcion);
    }
    this.selectPrefijos.addEventListener("change", () => {
      const seleccionado = this.selectPrefijos.value;
      this.inputPrefijo.value = seleccionado === "(sin prefijo)" ? "" : seleccionado;
      this.inputURI.value = mapa[seleccionado];
    });
  }

  renderizarArbolXML(nodo) {
    if (nodo.nodeType === Node.ELEMENT_NODE) {
      const details = document.createElement("details");
      details.open = true;

      const summary = document.createElement("summary");
      summary.innerHTML = `&lt;<strong>${nodo.nodeName}</strong>${
        Array.from(nodo.attributes).map(attr =>
          ` <span style="color:#9cdcfe">${attr.name}</span>=<span style="color:#ce9178">"${attr.value}"</span>`
        ).join("")
      }&gt;`;

      details.appendChild(summary);

      for (let hijo of nodo.childNodes) {
        const hijoRenderizado = this.renderizarArbolXML(hijo);
        if (hijoRenderizado) details.appendChild(hijoRenderizado);
      }

      return details;
    }

    if (nodo.nodeType === Node.TEXT_NODE) {
      const texto = nodo.nodeValue.trim();
      if (texto) {
        const span = document.createElement("span");
        span.textContent = texto;
        span.style.color = "#dcdcdc";
        return span;
      }
    }

    return null;
  }

  validarXPath(expresion) {
    try {
      const evaluador = new XPathEvaluator();
      const docVacio = document.implementation.createDocument(null, null);
      evaluador.evaluate(expresion, docVacio, null, XPathResult.ANY_TYPE, null);
      return true;
    } catch {
      return false;
    }
  }

  nodoAJSON(nodo) {
    if (nodo.nodeType === Node.ATTRIBUTE_NODE) {
      return { tipo: "atributo", nombre: nodo.nodeName, valor: nodo.nodeValue };
    }

    if (nodo.nodeType === Node.TEXT_NODE) {
      const texto = nodo.nodeValue.trim();
      return texto ? { tipo: "texto", valor: texto } : null;
    }

    if (nodo.nodeType === Node.ELEMENT_NODE) {
      const obj = {
        tipo: "elemento",
        etiqueta: nodo.nodeName,
        atributos: {},
        hijos: []
      };

      for (let attr of nodo.attributes) {
        obj.atributos[attr.name] = attr.value;
      }

      for (let hijo of nodo.childNodes) {
        const hijoJSON = this.nodoAJSON(hijo);
        if (hijoJSON) obj.hijos.push(hijoJSON);
      }

      return obj;
    }

    return null;
  }

  evaluarXPath() {
    const expresion = this.inputXPath.value.trim();
    const prefijo = this.inputPrefijo.value.trim();
    const uri = this.inputURI.value.trim();
    this.salidaJSON.textContent = "";
    this.mensaje.textContent = "";
    this.resultadoJSON = "";

    if (!this.xmlDoc) {
      this.mensaje.textContent = "Primero debes cargar un archivo XML.";
      return;
    }

    if (!expresion) {
      this.mensaje.textContent = "Introduce una expresión XPath.";
      return;
    }

    if (!this.validarXPath(expresion)) {
      this.mensaje.textContent = "La expresión XPath no es válida.";
      return;
    }

    const resolver = prefijo && uri
      ? (prefix => (prefix === prefijo ? uri : null))
      : null;

    try {
      const evaluador = new XPathEvaluator();
      const resultadoXPath = evaluador.evaluate(
        expresion,
        this.xmlDoc,
        resolver,
        XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
        null
      );

      const valores = [];

      for (let i = 0; i < resultadoXPath.snapshotLength; i++) {
        const nodo = resultadoXPath.snapshotItem(i);
        const json = this.nodoAJSON(nodo);
        if (json) valores.push(json);
      }

      if (valores.length === 0) {
        this.salidaJSON.textContent = "[]";
        this.mensaje.textContent = "No se encontraron coincidencias.";
      } else {
        this.resultadoJSON = JSON.stringify(valores, null, 2);
        this.salidaJSON.textContent = this.resultadoJSON;
      }
    } catch (err) {
      this.mensaje.textContent = "Error al evaluar XPath.";
    }
  }
}

// Instanciación
const elementos = document.querySelectorAll("input, input, input, input, select, button, p, section, pre");
new XPathEvaluatorApp(elementos);
