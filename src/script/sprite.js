/*

Sprite classes and image resource loading

*/


function asyncImageLoad(parent_sprite, i){
    const img = new Image(60,60);
    img.onload = () => {
        parent_sprite.frames.push(img);
        asyncImageLoad(parent_sprite, i+1);
    }
    img.onerror = (event) => {
        event.stopPropagation();
        event.preventDefault();
        if(parent_sprite.frames.length > 0) parent_sprite.ready = true;
        console.error('Image failed to load');
    };
    try{
        img.src = parent_sprite.path+i;
    } catch(e){
        //caught
    }
}

class Sprite{
    constructor(path){
        this.path = path;
        this.frames = [];
        this.framerate = 1/15;
        this.ready = false;

        // construct elements
        asyncImageLoad(this,0);
        /*for(let i = 0; i < frame_count; i++){
            let img = new Image();
            img.
            img.src = path+i;
            this.frames.push(img);
        }*/
    }

    frame_at(time, loop){
        if(this.frames.length == 1) return this.frames[0];
        else if(!loop && time > this.frames.length*this.framerate) return this.frames[this.frames.length-1];
        else return this.frames[Math.floor(time/this.framerate)%this.frames.length];
    }
}