/* Partner tabs on the homepage: click, or use the arrow, Home and End keys. */
( function () {
  const list = document.querySelector( ".partners-tabs" );
  if ( !list ) return;

  const tabs = [ ...list.querySelectorAll( '[role="tab"]' ) ];
  const panelOf = ( tab ) => document.getElementById( tab.getAttribute( "aria-controls" ) );

  function select( tab ) {
    tabs.forEach( ( t ) => {
      const on = t === tab;
      t.setAttribute( "aria-selected", String( on ) );
      t.tabIndex = on ? 0 : -1;
      panelOf( t ).hidden = !on;
    } );
  }

  tabs.forEach( ( tab, i ) => {
    tab.addEventListener( "click", () => select( tab ) );
    tab.addEventListener( "keydown", ( e ) => {
      const next = {
        ArrowRight: ( i + 1 ) % tabs.length,
        ArrowLeft: ( i - 1 + tabs.length ) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[ e.key ];
      if ( next === undefined ) return;
      e.preventDefault();
      select( tabs[ next ] );
      tabs[ next ].focus();
    } );
  } );

  select( tabs[ 0 ] );
  list.hidden = false;
} )();
