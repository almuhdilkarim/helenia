/**
 * item page.
 *
 * defers scripts library for course page posttype.
 *
 * @since 0.0.1
 *
 * @package gravite-helena
 * @subpackage script
 * @copyright 2025@almuhdilkarim <null@yuros.org>
 */


class gravite_helena_page {


    constructor() {

        this.screen =  window.screen.width;

        this.action_lang();
        this.module_lock();

    }


    action_lang() {

        let area=document.getElementById('langnav');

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



    // ------------------------------
    // LOCK MODULE
    // ------------------------------
    module_lock() {
        
        window.addEventListener('contextmenu', function(e) {
            e.preventDefault(); 
        });

        document.onkeydown = (e) => {
            if (e.key == 123) {
                e.preventDefault();
            }
            if (e.ctrlKey && e.shiftKey && e.key == 'I') {
                e.preventDefault();
            }
            if (e.ctrlKey && e.shiftKey && e.key == 'C') {
                e.preventDefault();
            }
            if (e.ctrlKey && e.shiftKey && e.key == 'J') {
                e.preventDefault();
            }
            if (e.ctrlKey && e.key == 'U') {
                e.preventDefault();
            }
        };
    }
}

new gravite_helena_page();