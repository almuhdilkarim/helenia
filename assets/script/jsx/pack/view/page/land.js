/**
 * land main.
 *
 * defers scripts library for course home.
 *
 * @since 0.0.1
 *
 * @package gravite-helena
 * @subpackage script
 * @copyright 2025@almuhdilkarim <null@yuros.org>
 */


import { rozard_engine } from '../../core/main.js';


class gravite_helena_home {


    constructor() {

        this.screen =  window.screen.width;

        window.addEventListener( 'load', ()=> {
            this.module_navi();
            this.action_lang();
            this.secure_lock();

        });
    }


    // ------------------------------
    // PROC MODULE
    // ------------------------------
    module_data_make( action, value, props ) {

        let states = 'off';
        let initia = document.getElementById(action);
        let target = ( ! props ) ? 'data-mobi' : props ;

        // validate action
        if ( ! initia ){ return }

        initia.addEventListener('click', ()=> {

            states = (states === 'on') ? 'off' : 'on';
            ( states == 'off' ) ? document.body.removeAttribute(target) : document.body.setAttribute( target, value );
  
        })
    }



    // ------------------------------
    // NAVI MODULE
    // ------------------------------
    module_navi_mobi() { 

        if ( this.screen  > 1024 ) {
            return
        }

        this.module_data_make( "mobi-meet", "meet", 'data-mobi' );
        this.module_data_make( "mobi-post", "post", 'data-mobi' );
        this.module_data_make( "mobi-work", "work", 'data-mobi' );
        this.module_data_make( "mobi-eval", "eval", 'data-mobi' );
        this.module_data_make( "mobi-task", "task", 'data-mobi' );
    }


    module_navi_time() {

        const engine = new rozard_corest();
        engine.body_data("open-meet", "open", "open-meet");
        
    }


    module_navi() {
        this.module_navi_mobi();
        this.module_navi_time();
    }


    action_lang() {

        let area=document.querySelector('.core.pool.lang');

        document.getElementById('open-lang').addEventListener('click', ()=> {

            let stat =  document.body.getAttribute( "open-lang" )

            if ( stat == 'open' ) {
                document.body.removeAttribute( "open-lang" );
            }
            else {
                document.body.setAttribute( "open-lang", "open" );
            }
        
            area.addEventListener('mouseleave', ()=> {
               document.body.removeAttribute( "open-lang" );
            })
        })
    }

   

}

new gravite_helena_home();