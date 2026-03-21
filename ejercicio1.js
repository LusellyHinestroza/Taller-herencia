
class Empleado{
    constructor(nombre,cargo,salario){
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.activo = true;
    }

    presentarse(){
        return "Hola" + this.nombre + "cargo: " +this.cargo
    };

    calcularSalarioAnual(){
        return this.salario * 12;
    }

     desactivar(){
        return this.activo ? "Cuenta activa" : "Inactivo";
    }

    info(){
       return this.nombre + this.cargo + this.salario + " " + this.activo
    }

}


// 1.2 clase extendida: lider

class Lider extends Empleado{
    constructor(nombre,salario, equipo){
        super(nombre,"Lider de equipo",salario);
        this.equipo = equipo;
    }

    presentarEquipo(){
        return "el equipo esta conformado por: " + this.equipo.join(", ");

    }

    agregarMiembro(nombre){
        return this.equipo.push(nombre)
    }
    
    info(){
        return " tiene " + this.equipo.length + " personas"
    }
}




// Lideres
let lider_1 = new Lider("Marisol",(12000),["Pedro", "Esperanza", "Daniel"])
let lider_2 = new Lider("Martin",(12000),["Sofia","Miguel","Liam"])

//Empleados regulares
let empleado_1 = new Empleado("Fernando ","Gerente ",( 15000))
let empleado_2 = new Empleado("Angie", "Desarrolladora",(10000))
let empleado_3 = new Empleado("Valeria","Desarrolladora web", (12000))
let empleado_4 = new Empleado("Zully", "Desarrollador HTML", (20000))

// Calculo del costo total mensual de nomina sumando el salario de todos.
let empleados = [empleado_1,empleado_2,empleado_3,empleado_4,lider_1,lider_2]
const totalSalario = empleados.reduce((acomulador, elemento)=>{return acomulador + elemento.salario}, 0)

// Costo anual tota
console.log("Costo anual es de: " + totalSalario);

// Empleado desativado 
empleado_1.activo = false;
console.log("Empleado: " + empleado_1.info() + " " + empleado_1.desactivar());

// Presenta al equipo
console.log("La lider: " + lider_1.nombre + " " + lider_1.info() + " "+ lider_1.presentarEquipo());

