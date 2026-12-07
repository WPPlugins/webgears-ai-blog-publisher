/* WebGears AI Blog Publisher — Main page JS (Overview, Topics, Links, Schedule, History) */
/* global jQuery, wgbp, wgbpData */

( function ( $ ) {
	'use strict';

	$( function () {

		var s = wgbp.strings;

		function setStatus( $el, type, text ) {
			$el.removeClass( 'wgbp-success wgbp-error' ).addClass( type ? 'wgbp-' + type : '' ).text( text || '' );
		}

		// ---------------------------------------------------------------- Main tabs
		// URL hash: #tab or #tab/field-id. The field is scrolled into view and highlighted,
		// so a "Getting started" step lands exactly on the setting it talks about.
		// A tab can have sub-tabs (Links: posts / woo / settings): #links/woo opens one directly.
		var $wrap = $( '.wgbp-wrap' );

		// Sub-panels are found by ID (wgbp-{tab}-{key}), never by nesting, and are put back
		// right after their sub-tab bar. So markup added by other code (e.g. an add-on that
		// leaves a <div> open) cannot hide one sub-panel inside another.
		function subpanelsOf( $bar ) {
			var tab = $bar.closest( '.wgbp-panel' ).attr( 'id' ).replace( 'wgbp-tab-', '' );
			return $bar.find( '[data-subtab]' ).map( function () {
				return document.getElementById( 'wgbp-' + tab + '-' + $( this ).data( 'subtab' ) );
			} );
		}

		$( '.wgbp-panel .wgbp-subtabs' ).each( function () {
			var $after = $( this );
			subpanelsOf( $after ).each( function () {
				if ( this ) {
					$( this ).insertAfter( $after );
					$after = $( this );
				}
			} );
		} );

		function openSubtab( $panel, key ) {
			var $bar = $panel.find( '.wgbp-subtabs' ).first();
			var $btn = $bar.find( '[data-subtab="' + key + '"]' );
			var tab  = $panel.attr( 'id' ).replace( 'wgbp-tab-', '' );
			var el   = document.getElementById( 'wgbp-' + tab + '-' + key );
			if ( ! $btn.length || ! el ) {
				return false;
			}
			$bar.find( '[data-subtab]' ).removeClass( 'is-active' ).attr( 'aria-selected', 'false' );
			$btn.addClass( 'is-active' ).attr( 'aria-selected', 'true' );
			$( subpanelsOf( $bar ).get() ).removeClass( 'is-active' );
			$( el ).addClass( 'is-active' );
			return true;
		}

		function openTab( tab, focusId ) {
			if ( ! $( '#wgbp-tab-' + tab ).length ) {
				tab = $wrap.data( 'initial-tab' ) || 'overview';
			}
			$( '.wgbp-nav .nav-tab' ).removeClass( 'nav-tab-active' ).filter( '[data-tab="' + tab + '"]' ).addClass( 'nav-tab-active' );
			$( '.wgbp-panel' ).removeClass( 'is-active' );
			var $panel = $( '#wgbp-tab-' + tab ).addClass( 'is-active' );

			if ( focusId && openSubtab( $panel, focusId ) ) {
				window.scrollTo( 0, 0 );
				return;
			}

			var $target = focusId ? $( document.getElementById( focusId ) ) : $();
			// A field inside a sub-tab: show that sub-tab first.
			var $sub = $target.closest( '.wgbp-subpanel' );
			if ( $sub.length && ! $sub.hasClass( 'is-active' ) ) {
				openSubtab( $panel, $sub.attr( 'id' ).replace( 'wgbp-' + tab + '-', '' ) );
			}
			if ( $target.length ) {
				setTimeout( function () {
					$target[ 0 ].scrollIntoView( { behavior: 'smooth', block: 'center' } );
					if ( $target.is( ':input' ) ) {
						$target.trigger( 'focus' );
					}
					var $card = $target.closest( '.wgbp-card' ).length ? $target.closest( '.wgbp-card' ) : $target;
					$card.removeClass( 'wgbp-flash' ).width();
					$card.addClass( 'wgbp-flash' );
				}, 50 );
			} else {
				window.scrollTo( 0, 0 );
			}
		}

		function parseHash( hash ) {
			var parts = String( hash || '' ).replace( /^#/, '' ).split( '/' );
			return { tab: parts[ 0 ], focus: parts[ 1 ] || '' };
		}

		$( document ).on( 'click', '.wgbp-nav .nav-tab[data-tab], a.wgbp-tab-link[href^="#"]', function ( e ) {
			var href = $( this ).attr( 'href' );
			var h    = parseHash( href );
			e.preventDefault();
			openTab( h.tab, h.focus );
			if ( window.history.replaceState ) {
				window.history.replaceState( null, '', '#' + h.tab );
			}
		} );

		$( document ).on( 'click', '.wgbp-subtabs [data-subtab]', function ( e ) {
			var $panel = $( this ).closest( '.wgbp-panel' );
			var key    = $( this ).data( 'subtab' );
			e.preventDefault();
			openSubtab( $panel, key );
			if ( window.history.replaceState ) {
				window.history.replaceState( null, '', '#' + $panel.attr( 'id' ).replace( 'wgbp-tab-', '' ) + '/' + key );
			}
		} );

		var start = parseHash( window.location.hash );
		openTab( start.tab || $wrap.data( 'initial-tab' ), start.focus );

		$( window ).on( 'hashchange', function () {
			var h = parseHash( window.location.hash );
			openTab( h.tab, h.focus );
		} );

		// Where to come back after a save: the same tab and sub-tab.
		function currentHash( $el ) {
			var tab  = $el.closest( '.wgbp-panel' ).attr( 'id' ).replace( 'wgbp-tab-', '' );
			var $sub = $el.closest( '.wgbp-subpanel' );
			return '#' + tab + ( $sub.length ? '/' + $sub.attr( 'id' ).replace( 'wgbp-' + tab + '-', '' ) : '' );
		}
		wgbp.currentHash = currentHash;

		// After "Save", come back to the same tab (options.php returns to the referer URL).
		$( document ).on( 'submit', '.wgbp-tab-form', function () {
			var $ref = $( this ).find( 'input[name="_wp_http_referer"]' );
			if ( $ref.length ) {
				$ref.val( $ref.val().split( '#' )[ 0 ] + currentHash( $( this ) ) );
			}
		} );

		// Forms that ask before they do something (e.g. History → "Clean up").
		$( document ).on( 'submit', '.wgbp-confirm-form', function ( e ) {
			if ( ! window.confirm( $( this ).data( 'confirm' ) ) ) {
				e.preventDefault();
			}
		} );

		// Page pickers ("…or pick a page") fill the URL field next to them.
		$( document ).on( 'change', '.wgbp-page-pick', function () {
			if ( this.value ) {
				$( document.getElementById( $( this ).data( 'target' ) ) ).val( this.value ).trigger( 'input' );
				$( this ).val( '' );
			}
		} );

		// ---------------------------------------------------------------- Key page link
		var ownHosts = wgbpData.ownHosts || [];

		function isOwnUrl( url ) {
			url = $.trim( url );
			if ( ! url || ( '/' === url.charAt( 0 ) && '/' !== url.charAt( 1 ) ) ) {
				return true;
			}
			var m = url.replace( /^https?:\/\//i, '' ).split( /[\/?#:]/ )[ 0 ].toLowerCase();
			return -1 !== $.inArray( m, ownHosts );
		}

		function checkMainLinkUrl() {
			var ok = isOwnUrl( $( '#wgbp-ml-url' ).val() );
			$( '#wgbp-ml-url' ).toggleClass( 'wgbp-invalid', ! ok );
			$( '#wgbp-ml-url-help' ).toggleClass( 'wgbp-error-text', ! ok );
			$( '#wgbp-ml-url' ).closest( 'form' ).find( ':submit' ).prop( 'disabled', ! ok );
		}

		wgbp.isOwnUrl = isOwnUrl;
		$( '#wgbp-ml-url' ).on( 'input', checkMainLinkUrl );
		$( '#wgbp-ml-phrase' ).on( 'input', function () {
			var v = $.trim( this.value );
			if ( v ) {
				$( '#wgbp-ml-preview' ).text( v );
			}
		} );
		if ( $( '#wgbp-ml-url' ).length ) {
			checkMainLinkUrl();
		}

		// Choice cards: highlight the checked one.
		function syncChoices() {
			$( '.wgbp-choice' ).each( function () {
				var $in = $( this ).find( 'input[type="radio"]' );
				if ( $in.length && ! $in.prop( 'disabled' ) ) {
					$( this ).toggleClass( 'is-checked', $in.prop( 'checked' ) );
				}
			} );
		}
		$( document ).on( 'change', '.wgbp-choice input', syncChoices );
		syncChoices();

		// ---------------------------------------------------------------- Add topics
		$( '#wgbp-add-topics-btn' ).on( 'click', function () {
			var topics  = $.trim( $( '#wgbp-new-topics' ).val() );
			var $status = $( '#wgbp-add-topics-status' );
			var $btn    = $( this );

			if ( ! topics ) {
				setStatus( $status, 'error', s.no_topics );
				return;
			}

			$btn.prop( 'disabled', true );
			setStatus( $status, '', '' );

			$.post( wgbp.ajaxUrl, {
				action: 'wgbp_add_topics',
				nonce:  wgbp.nonce,
				topics: topics
			} ).done( function ( response ) {
				if ( response.success ) {
					setStatus( $status, 'success', response.data.message );
					$( '#wgbp-new-topics' ).val( '' );
					setTimeout( function () {
						window.location.reload();
					}, 700 );
				} else {
					$btn.prop( 'disabled', false );
					setStatus( $status, 'error', ( response.data && response.data.message ) || s.error );
				}
			} ).fail( function () {
				$btn.prop( 'disabled', false );
				setStatus( $status, 'error', s.error );
			} );
		} );

		// ---------------------------------------------------------------- Select all
		$( '#wgbp-select-all-cb' ).on( 'change', function () {
			$( '.wgbp-topic-cb:not(:disabled)' ).prop( 'checked', $( this ).prop( 'checked' ) );
		} );

		// ---------------------------------------------------------------- Delete (one or bulk)
		function removeRows( ids ) {
			$.each( ids, function ( i, id ) {
				$( '#wgbp-topic-row-' + id ).fadeOut( 250, function () {
					$( this ).remove();
				} );
			} );
		}

		$( document ).on( 'click', '.wgbp-delete-btn', function () {
			if ( ! window.confirm( s.confirm_del ) ) {
				return;
			}

			var $btn    = $( this );
			var topicId = $btn.data( 'topic-id' );
			var $status = $( '#wgbp-row-status-' + topicId );

			$btn.prop( 'disabled', true );

			$.post( wgbp.ajaxUrl, {
				action:   'wgbp_delete_topic',
				nonce:    wgbp.nonce,
				topic_id: topicId
			} ).done( function ( response ) {
				if ( response.success ) {
					removeRows( [ topicId ] );
				} else {
					$btn.prop( 'disabled', false );
					$status.attr( 'class', 'wgbp-row-status error' ).text( ( response.data && response.data.message ) || s.error );
				}
			} ).fail( function () {
				$btn.prop( 'disabled', false );
				$status.attr( 'class', 'wgbp-row-status error' ).text( s.error );
			} );
		} );

		$( '#wgbp-bulk-apply' ).on( 'click', function () {
			var action  = $( '#wgbp-bulk-action' ).val();
			var $status = $( '#wgbp-bulk-status' );
			var ids     = $( '.wgbp-topic-cb:checked' ).map( function () {
				return this.value;
			} ).get();

			// Other actions belong to add-ons, which handle them in their own scripts.
			if ( 'delete' !== action ) {
				return;
			}
			if ( ! ids.length ) {
				setStatus( $status, 'error', s.select_some );
				return;
			}
			if ( ! window.confirm( s.confirm_bulk.replace( '%d', ids.length ) ) ) {
				return;
			}

			var $btn = $( this ).prop( 'disabled', true );

			$.post( wgbp.ajaxUrl, {
				action:    'wgbp_delete_topic',
				nonce:     wgbp.nonce,
				topic_ids: ids
			} ).done( function ( response ) {
				if ( response.success ) {
					setStatus( $status, 'success', response.data.message );
					removeRows( response.data.deleted || ids );
					$( '#wgbp-select-all-cb' ).prop( 'checked', false );
				} else {
					setStatus( $status, 'error', ( response.data && response.data.message ) || s.error );
				}
			} ).fail( function () {
				setStatus( $status, 'error', s.error );
			} ).always( function () {
				$btn.prop( 'disabled', false );
			} );
		} );

		// ---------------------------------------------------------------- Generate (one at a time)
		// While a post is being written every other Generate button is locked, so the server
		// is never asked for several posts at once.
		var isGenerating = false;

		function lockGenerateButtons( $except ) {
			$( '.wgbp-generate-btn' ).not( $except ).each( function () {
				var id = $( this ).data( 'topic-id' );
				$( this ).prop( 'disabled', true ).attr( 'aria-disabled', 'true' );
				var $st = $( '#wgbp-row-status-' + id );
				if ( ! $st.text() ) {
					$st.attr( 'class', 'wgbp-row-status wgbp-waiting' ).text( s.waiting );
				}
			} );
		}

		function unlockGenerateButtons() {
			$( '.wgbp-generate-btn' ).prop( 'disabled', false ).removeAttr( 'aria-disabled' );
			$( '.wgbp-row-status.wgbp-waiting' ).attr( 'class', 'wgbp-row-status' ).text( '' );
		}

		$( document ).on( 'click', '.wgbp-generate-btn', function () {
			if ( isGenerating ) {
				return;
			}

			var $btn    = $( this );
			var topicId = $btn.data( 'topic-id' );
			var $row    = $( '#wgbp-topic-row-' + topicId );
			var $status = $( '#wgbp-row-status-' + topicId );

			isGenerating = true;
			$btn.prop( 'disabled', true );
			lockGenerateButtons( $btn );
			$row.find( '.wgbp-row-msg' ).remove();
			$row.find( '.wgbp-col-status' ).html( $( '<span class="wgbp-pill wgbp-pill-writing">' ).text( '…' ) );
			$status.attr( 'class', 'wgbp-row-status generating' ).text( s.generating ).append( '<span class="wgbp-spinner"></span>' );

			$.post( wgbp.ajaxUrl, {
				action:   'wgbp_generate_single',
				nonce:    wgbp.nonce,
				topic_id: topicId
			} ).done( function ( response ) {
				if ( response.success ) {
					var data = response.data;
					var $msg = $( '<span>' ).text( s.generated + ' ' );

					if ( data.edit_url ) {
						$msg.append( $( '<a>', { href: data.edit_url, text: s.edit_post } ) );
					}
					if ( data.view_url ) {
						$msg.append( ' · ', $( '<a>', { href: data.view_url, target: '_blank', rel: 'noopener', text: s.view_post } ) );
					}

					$status.attr( 'class', 'wgbp-row-status success' ).empty().append( $msg );
					$row.attr( 'data-status', 'used' );
					$row.find( '.wgbp-col-status' ).html( $( '<span class="wgbp-pill wgbp-pill-used">' ).text( s.used ) );
					$row.find( '.wgbp-topic-cb' ).prop( 'checked', false );
					$btn.remove();
				} else {
					$btn.prop( 'disabled', false );
					$row.find( '.wgbp-col-status' ).html( $( '<span class="wgbp-pill wgbp-pill-failed">' ).text( s.failed ) );
					$status.attr( 'class', 'wgbp-row-status error' ).text( ( response.data && response.data.message ) || s.error );
				}
			} ).fail( function () {
				$btn.prop( 'disabled', false );
				$status.attr( 'class', 'wgbp-row-status error' ).text( s.error );
			} ).always( function () {
				isGenerating = false;
				unlockGenerateButtons();
			} );
		} );

	} );

} )( jQuery );
