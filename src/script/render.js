
class RenderObject {
    constructor(){
        this.id = crypto.randomUUID();
        this.scene;
    }

    predict(rnd){


    }

    update(rnd){


    }

    render(rnd){


    }
}

class RenderScene {
    constructor(){
        this.renderObjects = new Map();
        this.pendingAdds = new Map();
        this.pendingRemovals = new Map();

    }

    predict(rnd){
        this.applyChanges();
        for (const obj of this.renderObjects.values()) {
            obj.predict(rnd);
        }
    }

    update(rnd){
        for (const obj of this.renderObjects.values()) {
            obj.update(rnd);
        }
    }

    render(rnd){
        rnd.ctx.get('background').fillStyle = '#012';
        rnd.ctx.get('background').fillRect(0, 0, window.innerWidth, window.innerHeight);
        rnd.ctx.get('midground').clearRect(0, 0, window.innerWidth, window.innerHeight);
        rnd.ctx.get('foreground').clearRect(0, 0, window.innerWidth, window.innerHeight);
        rnd.ctx.get('interface').clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (const [id, obj] of this.renderObjects) {
            obj.render(rnd);
        }
    }

    addRenderObject(obj){
        obj.scene = this;
        this.pendingRemovals.delete(obj.id);
        this.pendingAdds.set(obj.id, obj);
    }

    removeRenderObject(id){
        obj.scene = null;
        this.pendingAdds.delete(id);
        this.pendingRemovals.add(id);
    }

    applyChanges(){
        for (const id of this.pendingRemovals) {
            this.renderObjects.delete(id);
        }

        for (const [id, obj] of this.pendingAdds) {
            this.renderObjects.set(id, obj);
        }

        this.pendingAdds.clear();
        this.pendingRemovals.clear();
    }
}

class Renderer{
    constructor(){
        this.lastTime = 0;
        this.startTime;
        this.dt;
        this.physicsFrame = 0;
        this.physicsFramerate = 1/15;
        this.activeScene;
        this.canvas = new Map();
        this.ctx = new Map();
        this.createCanvas('background',1);
        this.createCanvas('midground',2);
        this.createCanvas('foreground',3);
        this.createCanvas('interface',4);
        this.handleResize();
    }

    loop(timestamp) {
        // Convert milliseconds to seconds
        this.dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;
        if(this.startTime == null) this.startTime = timestamp;

        // Calculate physics framerate
        this.physicsFrame += this.dt;

        if(this.activeScene != null){
            if(this.physicsFrame > this.physicsFramerate){
                this.activeScene.predict(this);
                this.physicsFrame -= this.physicsFramerate;
            }
            this.activeScene.update(this);
            this.activeScene.render(this);
        }
    }

    createCanvas(name, zlayer){
        const new_canvas = document.createElement('canvas');
        new_canvas.style.zIndex = zlayer;
        new_canvas.id = name;
        document.body.appendChild(new_canvas);
        this.canvas.set(name, new_canvas);
        this.ctx.set(name, new_canvas.getContext("2d"));
    }

    handleResize(){
        for(const [id, obj] of this.canvas){
            obj.width = window.innerWidth;
            obj.height = window.innerHeight;
        }
    }
}