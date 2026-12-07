/* WebGears AI Blog Publisher — Settings page JS */
/* global jQuery, wgbp, wgbpData */

( function ( $ ) {
	'use strict';

	$( function () {

		var s = wgbp.strings;

		// Old hashes from 1.0.x / 1.1.0 links (e.g. the Pro add-on) → new places.
		var legacy = { gpt: 'ai' };
		var onMainPage = { publish: 'schedule', scheduling: 'schedule', overview: 'overview', topics: 'topics', links: 'links', schedule: 'schedule', history: 'history' };

		// ---------------------------------------------------------------- Tabs
		// URL hash: #tab or #tab/field-id. The field is scrolled into view and highlighted,
		// so a "Getting started" step lands exactly on the setting it talks about.
		function openTab( tab, focusId ) {
			tab = legacy[ tab ] || tab;
			if ( onMainPage[ tab ] && wgbpData.mainUrl ) {
				window.location.replace( wgbpData.mainUrl + '#' + onMainPage[ tab ] + ( focusId ? '/' + focusId : '' ) );
				return;
			}
			if ( ! $( '#wgbp-tab-' + tab ).length ) {
				tab = 'ai';
			}

			$( '.wgbp-settings-tabs button' ).removeClass( 'is-active' ).filter( '[data-tab="' + tab + '"]' ).addClass( 'is-active' );
			$( '.wgbp-panel' ).removeClass( 'is-active' );
			$( '#wgbp-tab-' + tab ).addClass( 'is-active' );
			$( '#wgbp-savebar' ).toggle( 'help' !== tab );

			if ( focusId ) {
				var $field = $( document.getElementById( focusId ) );
				if ( $field.length ) {
					setTimeout( function () {
						$field[ 0 ].scrollIntoView( { behavior: 'smooth', block: 'center' } );
						$field.trigger( 'focus' );
						var $card = $field.closest( '.wgbp-card' );
						$card.removeClass( 'wgbp-flash' ).width();
						$card.addClass( 'wgbp-flash' );
					}, 50 );
				}
			}
		}

		function readHash() {
			var hash = window.location.hash.replace( /^#/, '' ).replace( /^tab-/, '' );
			var parts = hash.split( '/' );
			return { tab: parts[ 0 ] || 'ai', focus: parts[ 1 ] || '' };
		}

		$( '.wgbp-settings-tabs button' ).on( 'click', function () {
			var tab = $( this ).data( 'tab' );
			openTab( tab );
			if ( window.history.replaceState ) {
				window.history.replaceState( null, '', '#' + tab );
			}
		} );

		var start = readHash();
		openTab( start.tab, start.focus );

		$( window ).on( 'hashchange', function () {
			var h = readHash();
			openTab( h.tab, h.focus );
		} );

		// Keep the open tab after "Save changes" (options.php redirects back without the hash).
		$( '#wgbp-settings-form' ).on( 'submit', function () {
			var tab = $( '.wgbp-settings-tabs button.is-active' ).data( 'tab' ) || 'ai';
			var $ref = $( this ).find( 'input[name="_wp_http_referer"]' );
			if ( $ref.length ) {
				$ref.val( $ref.val().split( '#' )[ 0 ] + '#' + tab );
			}
			isDirty = false;
		} );

		// ---------------------------------------------------------------- Show / hide keys
		$( document ).on( 'click', '.wgbp-show-key', function () {
			var input  = document.getElementById( $( this ).data( 'target' ) );
			var hidden = 'password' === input.type;
			input.type = hidden ? 'text' : 'password';
			$( this ).text( hidden ? s.hide : s.show );
		} );

		// ---------------------------------------------------------------- AI service (OpenAI / Gemini)
		function syncChoices() {
			$( '.wgbp-choice' ).each( function () {
				var $in = $( this ).find( 'input[type="radio"]' );
				if ( $in.length && ! $in.prop( 'disabled' ) ) {
					$( this ).toggleClass( 'is-checked', $in.prop( 'checked' ) );
				}
			} );
		}

		function updateProvider() {
			var provider = $( 'input[name="wgbp_settings[ai_provider]"]:checked' ).val() || 'openai';
			$( '.wgbp-provider-section, .wgbp-provider-status' ).each( function () {
				this.hidden = $( this ).data( 'provider' ) !== provider;
			} );
			syncChoices();
		}
		$( document ).on( 'change', '.wgbp-choice input', updateProvider );
		updateProvider();

		function updateGeminiInfo() {
			$( '#wgbp-gemini-model-info' ).text( $( '#wgbp-gemini-model option:selected' ).data( 'desc' ) || '' );
		}
		$( '#wgbp-gemini-model' ).on( 'change', updateGeminiInfo );

		// ---------------------------------------------------------------- Model hint
		var reasoningPrefixes = [ 'o1', 'o2', 'o3', 'o4', 'gpt-5' ];

		function updateModelInfo() {
			var model = $( '#wgbp_model_select' ).val() || '';
			var isReasoning = reasoningPrefixes.some( function ( p ) {
				return 0 === model.indexOf( p );
			} );
			$( '#wgbp_model_warning' ).toggle( isReasoning );
			$( '#wgbp-model-info-normal' ).toggle( ! isReasoning );
		}
		$( '#wgbp_model_select' ).on( 'change', updateModelInfo );
		updateModelInfo();

		// ---------------------------------------------------------------- Image search words
		function toggleKeywordMode() {
			var isCustom = 'custom' === $( '#wgbp-keyword-mode' ).val();
			$( '#wgbp-custom-keywords-row' ).toggle( isCustom );
			$( '#wgbp-custom-keywords-warning' ).toggle( isCustom && '' === $.trim( $( '#wgbp-custom-keywords' ).val() ) );
		}
		$( '#wgbp-keyword-mode' ).on( 'change', toggleKeywordMode );
		$( '#wgbp-custom-keywords' ).on( 'input', toggleKeywordMode );
		if ( $( '#wgbp-keyword-mode' ).length ) {
			toggleKeywordMode();
		}

		// ---------------------------------------------------------------- Unsaved changes
		var isDirty = false;
		$( '#wgbp-settings-form' ).on( 'input change', ':input', function () {
			if ( ! isDirty ) {
				isDirty = true;
				$( '#wgbp-save-msg' ).addClass( 'is-dirty' ).text( s.unsaved );
			}
		} );
		$( window ).on( 'beforeunload', function () {
			if ( isDirty ) {
				return s.unsaved;
			}
		} );

	} );

} )( jQuery );
