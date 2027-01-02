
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
        for (const obj of this.renderObjects.values()) {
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
            renderObjects.set(id, obj);
        }

        this.pendingAdds.clear();
        this.pendingRemovals.clear();
    }
}

class Renderer{
    constructor(){
        this.lastTime;
        this.startTime;
        this.dt;
        this.activeScene;
        this.canvas = new Map();
        this.ctx = new Map();
        this.createCanvas('background',1);
        this.createCanvas('midground',2);
        this.createCanvas('foreground',3);
        this.createCanvas('interface',4);
        resize();
    }

    loop(timestamp) {
        // Convert milliseconds to seconds
        this.dt = (timestamp - lastTime) / 1000;
        this.lastTime = timestamp;
        if(this.startTime == null) this.startTime = timestamp;

        if(this.activeScene != null){
            this.activeScene.predict(this);
            this.activeScene.update(this);
            this.activeScene.render(this);
        }
        requestAnimationFrame(this.loop);
    }

    createCanvas(name, zlayer){
        const new_canvas = document.createElement('canvas');
        new_canvas.style.zLayer = zlayer;
        document.body.appendChild(new_canvas);
        this.canvas.set(name, new_canvas);
        this.ctx.set(name, new_canvas.getContext("2d"));
    }

    handleResize(){
        for(let c of this.canvas){
            c.width = window.innerWidth;
            c.height = window.innerHeight;
        }
    }
}