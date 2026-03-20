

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
       return this.nombre + this.cargo + this.salario + this.activo
    }

}


// 1.2 clase extendida: lider

class Lider extends Empleado{
    constructor(nombre, salario, equipo){
        super(nombre,"Lider de equipo",salario);
        this.equipo = equipo;
    }

    presentarEquipo(){
        return "Mi equipo esta conformado por: " + this.equipo.join(", ");

    }

    agregarMiembro(nombre){
        return this.equipo.push(nombre)
    }
    
    info(){
        return "Equipo: tiene " + this.equipo.length + " personas"
    }
}

console.log(lider_1)


lider_1.agregarMiembro("marcos")
console.log(lider_1.presentarEquipo());
console.log("Salario de lider "+ lider_1.calcularSalarioAnual());

console.log(lider_1.info())

// 1.3
let lider_1 = new Lider("mari",parseFloat(12.000),["luca", "mateo","daniela"])
let lider_2 = new Lider("mari",parseFloat(12.000),["Marta", "mateo","daniela"])
let empleado_1 = new Empleado("Fernando","gerente", parseFloat(15.000))
let empleado_2 = new Empleado("Luselly", "desarrolladora", parseFloat(10.000))
let empleado_3 = new Empleado("Valeria","desarrolladora web", parseFloat(12.000))
let empleado_4 = new Empleado("Zully", "desarrollador HTML", parseFloat(20.000))
let empleados = [empleado_1,empleado_2,empleado_3,empleado_4,lider_1,lider_2]



console.log(empleado_1);
console.log(empleado_2);
console.log(empleado_3);
console.log(empleado_4);