"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var usuario_js_1 = require("./usuario.js");
var servicioUsuario_js_1 = require("./servicioUsuario.js");
var servicio = new servicioUsuario_js_1.ServicioUsuario();
servicio.agregar(new usuario_js_1.Usuario(1, "Felipe"));
servicio.agregar(new usuario_js_1.Usuario(2, "Ana"));
console.log(servicio.listar());
