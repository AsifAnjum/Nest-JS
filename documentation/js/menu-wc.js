'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">nestjs-intro documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search">
    <input type="text" placeholder="Type to search">
    <button type="button"
        class="search-input-clear"
        aria-label="Clear search"
        data-search-input-clear>&times;</button>
</div>
` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="architecture.html" data-type="chapter-link">
                                        <span class="icon ion-ios-git-branch"></span>Architecture
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-24e9523eb2b4e3535dada60079dae0ed26298e5fe171f41df337e4ca5af60d0d3d050681e1331a3bc63d85a16d2b0fa76a1b8e1903089ded51a62b19052acd36"' : 'data-bs-target="#xs-controllers-links-module-AppModule-24e9523eb2b4e3535dada60079dae0ed26298e5fe171f41df337e4ca5af60d0d3d050681e1331a3bc63d85a16d2b0fa76a1b8e1903089ded51a62b19052acd36"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-24e9523eb2b4e3535dada60079dae0ed26298e5fe171f41df337e4ca5af60d0d3d050681e1331a3bc63d85a16d2b0fa76a1b8e1903089ded51a62b19052acd36"' :
                                            'id="xs-controllers-links-module-AppModule-24e9523eb2b4e3535dada60079dae0ed26298e5fe171f41df337e4ca5af60d0d3d050681e1331a3bc63d85a16d2b0fa76a1b8e1903089ded51a62b19052acd36"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-24e9523eb2b4e3535dada60079dae0ed26298e5fe171f41df337e4ca5af60d0d3d050681e1331a3bc63d85a16d2b0fa76a1b8e1903089ded51a62b19052acd36"' : 'data-bs-target="#xs-injectables-links-module-AppModule-24e9523eb2b4e3535dada60079dae0ed26298e5fe171f41df337e4ca5af60d0d3d050681e1331a3bc63d85a16d2b0fa76a1b8e1903089ded51a62b19052acd36"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-24e9523eb2b4e3535dada60079dae0ed26298e5fe171f41df337e4ca5af60d0d3d050681e1331a3bc63d85a16d2b0fa76a1b8e1903089ded51a62b19052acd36"' :
                                        'id="xs-injectables-links-module-AppModule-24e9523eb2b4e3535dada60079dae0ed26298e5fe171f41df337e4ca5af60d0d3d050681e1331a3bc63d85a16d2b0fa76a1b8e1903089ded51a62b19052acd36"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-72f573186f8c156ac4c41b58a5d16874c3ba7fbe15688be8905448ad9e3540be3bd5ac29306b0a3e22a22c6602b138d6148697a4e9c5bb9fb004954a64d387f3"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-72f573186f8c156ac4c41b58a5d16874c3ba7fbe15688be8905448ad9e3540be3bd5ac29306b0a3e22a22c6602b138d6148697a4e9c5bb9fb004954a64d387f3"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-72f573186f8c156ac4c41b58a5d16874c3ba7fbe15688be8905448ad9e3540be3bd5ac29306b0a3e22a22c6602b138d6148697a4e9c5bb9fb004954a64d387f3"' :
                                            'id="xs-controllers-links-module-AuthModule-72f573186f8c156ac4c41b58a5d16874c3ba7fbe15688be8905448ad9e3540be3bd5ac29306b0a3e22a22c6602b138d6148697a4e9c5bb9fb004954a64d387f3"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-72f573186f8c156ac4c41b58a5d16874c3ba7fbe15688be8905448ad9e3540be3bd5ac29306b0a3e22a22c6602b138d6148697a4e9c5bb9fb004954a64d387f3"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-72f573186f8c156ac4c41b58a5d16874c3ba7fbe15688be8905448ad9e3540be3bd5ac29306b0a3e22a22c6602b138d6148697a4e9c5bb9fb004954a64d387f3"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-72f573186f8c156ac4c41b58a5d16874c3ba7fbe15688be8905448ad9e3540be3bd5ac29306b0a3e22a22c6602b138d6148697a4e9c5bb9fb004954a64d387f3"' :
                                        'id="xs-injectables-links-module-AuthModule-72f573186f8c156ac4c41b58a5d16874c3ba7fbe15688be8905448ad9e3540be3bd5ac29306b0a3e22a22c6602b138d6148697a4e9c5bb9fb004954a64d387f3"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PostsModule.html" data-type="entity-link" >PostsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PostsModule-46e4796f0defe9232110686f482000d666ac56bf7330e2c69957d86aa5d90c27a41b968525dba6ebe9bcaeb6f8eaa4d4d9e114dda468df3e228bea031a7a4a3e"' : 'data-bs-target="#xs-controllers-links-module-PostsModule-46e4796f0defe9232110686f482000d666ac56bf7330e2c69957d86aa5d90c27a41b968525dba6ebe9bcaeb6f8eaa4d4d9e114dda468df3e228bea031a7a4a3e"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PostsModule-46e4796f0defe9232110686f482000d666ac56bf7330e2c69957d86aa5d90c27a41b968525dba6ebe9bcaeb6f8eaa4d4d9e114dda468df3e228bea031a7a4a3e"' :
                                            'id="xs-controllers-links-module-PostsModule-46e4796f0defe9232110686f482000d666ac56bf7330e2c69957d86aa5d90c27a41b968525dba6ebe9bcaeb6f8eaa4d4d9e114dda468df3e228bea031a7a4a3e"' }>
                                            <li class="link">
                                                <a href="controllers/PostsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PostsModule-46e4796f0defe9232110686f482000d666ac56bf7330e2c69957d86aa5d90c27a41b968525dba6ebe9bcaeb6f8eaa4d4d9e114dda468df3e228bea031a7a4a3e"' : 'data-bs-target="#xs-injectables-links-module-PostsModule-46e4796f0defe9232110686f482000d666ac56bf7330e2c69957d86aa5d90c27a41b968525dba6ebe9bcaeb6f8eaa4d4d9e114dda468df3e228bea031a7a4a3e"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PostsModule-46e4796f0defe9232110686f482000d666ac56bf7330e2c69957d86aa5d90c27a41b968525dba6ebe9bcaeb6f8eaa4d4d9e114dda468df3e228bea031a7a4a3e"' :
                                        'id="xs-injectables-links-module-PostsModule-46e4796f0defe9232110686f482000d666ac56bf7330e2c69957d86aa5d90c27a41b968525dba6ebe9bcaeb6f8eaa4d4d9e114dda468df3e228bea031a7a4a3e"' }>
                                        <li class="link">
                                            <a href="injectables/PostsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PostsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-36724dfba890f28b9896a2a922af8f99972bb8fb358cd6f5f817099f917eff1ee7b03ba9c5c51eb200423a78fc0940bd6554f50dfaa0c378059e6949677ba774"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-36724dfba890f28b9896a2a922af8f99972bb8fb358cd6f5f817099f917eff1ee7b03ba9c5c51eb200423a78fc0940bd6554f50dfaa0c378059e6949677ba774"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-36724dfba890f28b9896a2a922af8f99972bb8fb358cd6f5f817099f917eff1ee7b03ba9c5c51eb200423a78fc0940bd6554f50dfaa0c378059e6949677ba774"' :
                                            'id="xs-controllers-links-module-UsersModule-36724dfba890f28b9896a2a922af8f99972bb8fb358cd6f5f817099f917eff1ee7b03ba9c5c51eb200423a78fc0940bd6554f50dfaa0c378059e6949677ba774"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-36724dfba890f28b9896a2a922af8f99972bb8fb358cd6f5f817099f917eff1ee7b03ba9c5c51eb200423a78fc0940bd6554f50dfaa0c378059e6949677ba774"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-36724dfba890f28b9896a2a922af8f99972bb8fb358cd6f5f817099f917eff1ee7b03ba9c5c51eb200423a78fc0940bd6554f50dfaa0c378059e6949677ba774"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-36724dfba890f28b9896a2a922af8f99972bb8fb358cd6f5f817099f917eff1ee7b03ba9c5c51eb200423a78fc0940bd6554f50dfaa0c378059e6949677ba774"' :
                                        'id="xs-injectables-links-module-UsersModule-36724dfba890f28b9896a2a922af8f99972bb8fb358cd6f5f817099f917eff1ee7b03ba9c5c51eb200423a78fc0940bd6554f50dfaa0c378059e6949677ba774"' }>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/AppController.html" data-type="entity-link" >AppController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/AuthController.html" data-type="entity-link" >AuthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/PostsController.html" data-type="entity-link" >PostsController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UsersController.html" data-type="entity-link" >UsersController</a>
                                </li>
                            </ul>
                        </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#entities-links"' :
                                'data-bs-target="#xs-entities-links"' }>
                                <span class="icon ion-ios-apps"></span>
                                <span>Entities</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="entities-links"' : 'id="xs-entities-links"' }>
                                <li class="link">
                                    <a href="entities/User.html" data-type="entity-link" >User</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CreatePostDto.html" data-type="entity-link" >CreatePostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePostMetaOptionsDto.html" data-type="entity-link" >CreatePostMetaOptionsDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetUserParamDto.html" data-type="entity-link" >GetUserParamDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/GetUsersDto.html" data-type="entity-link" >GetUsersDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchPostDto.html" data-type="entity-link" >PatchPostDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/PatchUserDto.html" data-type="entity-link" >PatchUserDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AppService.html" data-type="entity-link" >AppService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PostsService.html" data-type="entity-link" >PostsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UsersService.html" data-type="entity-link" >UsersService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});
