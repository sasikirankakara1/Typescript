class Bases{
    get display():string{
        return "hellos";
    }
}
class One extends Bases implements sasi{
    constructor(private fname:string,private lname:string){
        super()
    }
     get fullName(){
        return this.fname+' '+this.lname
    }

    set firstName(names:string){
        this.fname=names
    }
    displays(): void {
        console.log("hellos WOrl")
    }

}
interface sasi{
    displays():void
}


const userOne = new One('hellos','Worlds')
console.log(userOne)
console.log(userOne.fullName)
userOne.firstName="Hellos"
console.log(userOne.fullName)
console.log(userOne.display)
userOne.displays()